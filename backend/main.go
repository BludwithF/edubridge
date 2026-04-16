package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"regexp"
	"strings"
	"time"

	_ "github.com/go-sql-driver/mysql"
)

// DB adalah koneksi global ke MySQL
var DB *sql.DB

// ConsultationRequest adalah data yang dikirim dari form frontend
type ConsultationRequest struct {
	Name     string `json:"name"`
	Email    string `json:"email"`
	Interest string `json:"interest"`
	Message  string `json:"message"`
}

// ConsultationRecord adalah data yang disimpan + dibaca dari database
type ConsultationRecord struct {
	ID        int    `json:"id"`
	Name      string `json:"name"`
	Email     string `json:"email"`
	Interest  string `json:"interest"`
	Message   string `json:"message"`
	CreatedAt string `json:"created_at"`
}

// APIResponse adalah format respons standar
type APIResponse struct {
	Success bool        `json:"success"`
	Message string      `json:"message,omitempty"`
	Data    interface{} `json:"data,omitempty"`
	Error   string      `json:"error,omitempty"`
}

var validInterests = map[string]bool{
	"nextjs":        true,
	"golang":        true,
	"scholarship":   true,
	"certification": true,
	"other":         true,
}

var emailRegex = regexp.MustCompile(`^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$`)

// initDB membuka koneksi ke MySQL dan membuat tabel jika belum ada
func initDB() {
	dsn := fmt.Sprintf("%s:%s@tcp(%s:%s)/%s?parseTime=true&charset=utf8mb4",
		DBUser, DBPassword, DBHost, DBPort, DBName,
	)

	var err error
	DB, err = sql.Open("mysql", dsn)
	if err != nil {
		log.Fatalf("Gagal membuka koneksi database: %v", err)
	}

	// Verifikasi koneksi
	if err = DB.Ping(); err != nil {
		log.Fatalf("Gagal terhubung ke MySQL (%s:%s/%s): %v\nPastikan MySQL sudah berjalan dan konfigurasi di config.go sudah benar.", DBHost, DBPort, DBName, err)
	}

	DB.SetMaxOpenConns(10)
	DB.SetMaxIdleConns(5)
	DB.SetConnMaxLifetime(5 * time.Minute)

	createTable()
	log.Printf("Database MySQL terhubung: %s/%s", DBHost, DBName)
}

// createTable membuat tabel consultations jika belum ada
func createTable() {
	query := `
	CREATE TABLE IF NOT EXISTS consultations (
		id         INT AUTO_INCREMENT PRIMARY KEY,
		name       VARCHAR(100)  NOT NULL,
		email      VARCHAR(255)  NOT NULL,
		interest   VARCHAR(50)   NOT NULL,
		message    TEXT,
		created_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
	) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`

	if _, err := DB.Exec(query); err != nil {
		log.Fatalf("Gagal membuat tabel: %v", err)
	}
	log.Println("Tabel 'consultations' siap")
}

// enableCORS menambahkan header CORS untuk komunikasi dengan frontend lokal
func enableCORS(w http.ResponseWriter) {
	w.Header().Set("Access-Control-Allow-Origin", "http://localhost:3000")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
}

func writeJSON(w http.ResponseWriter, status int, payload interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(payload)
}

// handleConsultation menerima form konsultasi dari frontend dan menyimpan ke MySQL
func handleConsultation(w http.ResponseWriter, r *http.Request) {
	enableCORS(w)

	if r.Method == http.MethodOptions {
		w.WriteHeader(http.StatusNoContent)
		return
	}

	if r.Method != http.MethodPost {
		writeJSON(w, http.StatusMethodNotAllowed, APIResponse{Error: "Gunakan metode POST."})
		return
	}

	r.Body = http.MaxBytesReader(w, r.Body, 1<<20)

	var req ConsultationRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeJSON(w, http.StatusBadRequest, APIResponse{Error: "Format data tidak valid."})
		return
	}

	// --- Validasi ---
	req.Name = strings.TrimSpace(req.Name)
	if req.Name == "" || len(req.Name) < 2 || len(req.Name) > 100 {
		writeJSON(w, http.StatusBadRequest, APIResponse{Error: "Nama wajib diisi (2–100 karakter)."})
		return
	}

	req.Email = strings.TrimSpace(strings.ToLower(req.Email))
	if req.Email == "" || !emailRegex.MatchString(req.Email) {
		writeJSON(w, http.StatusBadRequest, APIResponse{Error: "Format email tidak valid."})
		return
	}

	if !validInterests[req.Interest] {
		writeJSON(w, http.StatusBadRequest, APIResponse{Error: "Pilihan bidang minat tidak valid."})
		return
	}

	req.Message = strings.TrimSpace(req.Message)
	if len(req.Message) > 1000 {
		writeJSON(w, http.StatusBadRequest, APIResponse{Error: "Pesan terlalu panjang (maks. 1000 karakter)."})
		return
	}

	// --- Simpan ke MySQL ---
	result, err := DB.Exec(
		`INSERT INTO consultations (name, email, interest, message) VALUES (?, ?, ?, ?)`,
		req.Name, req.Email, req.Interest, req.Message,
	)
	if err != nil {
		log.Printf("Gagal menyimpan data: %v", err)
		writeJSON(w, http.StatusInternalServerError, APIResponse{Error: "Gagal menyimpan data. Coba lagi."})
		return
	}

	id, _ := result.LastInsertId()
	log.Printf("[NEW] ID=%d | %s | %s | %s", id, req.Name, req.Email, req.Interest)

	writeJSON(w, http.StatusOK, APIResponse{
		Success: true,
		Message: fmt.Sprintf("Terima kasih, %s! Konsultasimu telah disimpan. Tim kami akan menghubungimu di %s dalam 24 jam.", req.Name, req.Email),
	})
}

// handleListConsultations mengembalikan semua data konsultasi dari database
func handleListConsultations(w http.ResponseWriter, r *http.Request) {
	enableCORS(w)

	if r.Method == http.MethodOptions {
		w.WriteHeader(http.StatusNoContent)
		return
	}

	if r.Method != http.MethodGet {
		writeJSON(w, http.StatusMethodNotAllowed, APIResponse{Error: "Gunakan metode GET."})
		return
	}

	rows, err := DB.Query(
		`SELECT id, name, email, interest, COALESCE(message, ''), created_at
		 FROM consultations
		 ORDER BY created_at DESC`,
	)
	if err != nil {
		log.Printf("Gagal membaca data: %v", err)
		writeJSON(w, http.StatusInternalServerError, APIResponse{Error: "Gagal membaca data."})
		return
	}
	defer rows.Close()

	records := []ConsultationRecord{}
	for rows.Next() {
		var r ConsultationRecord
		var createdAt time.Time
		if err := rows.Scan(&r.ID, &r.Name, &r.Email, &r.Interest, &r.Message, &createdAt); err != nil {
			continue
		}
		r.CreatedAt = createdAt.Format("2006-01-02 15:04:05")
		records = append(records, r)
	}

	writeJSON(w, http.StatusOK, APIResponse{
		Success: true,
		Data:    records,
	})
}

func handleHealth(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]string{
		"status":   "ok",
		"service":  "EduBridge API",
		"database": DBName,
	})
}

func main() {
	initDB()
	defer DB.Close()

	mux := http.NewServeMux()
	mux.HandleFunc("/api/consultation", handleConsultation)
	mux.HandleFunc("/api/consultations", handleListConsultations)
	mux.HandleFunc("/health", handleHealth)

	port := ":8080"
	log.Printf("EduBridge Backend berjalan di http://localhost%s", port)
	log.Printf("POST   /api/consultation   — terima form konsultasi")
	log.Printf("GET    /api/consultations  — lihat semua data")
	log.Printf("GET    /health             — cek status server")

	if err := http.ListenAndServe(port, mux); err != nil {
		log.Fatalf("Server gagal dijalankan: %v", err)
	}
}
