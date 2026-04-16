const path = require('path')
const os = require('os')

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Arahkan build output ke ext4 (/home) agar webpack tidak SIGBUS di NTFS
  distDir: path.join(os.homedir(), '.next-edubridge'),
}

module.exports = nextConfig
