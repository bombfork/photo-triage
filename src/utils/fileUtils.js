const fs = require('fs').promises;
const path = require('path');

async function createDirectoryIfNotExists(dirPath) {
  try {
    await fs.mkdir(dirPath, { recursive: true });
  } catch (error) {
    throw new Error(`Failed to create directory ${dirPath}: ${error.message}`);
  }
}

async function copyFile(sourcePath, destinationPath) {
  try {
    await fs.copyFile(sourcePath, destinationPath);
  } catch (error) {
    throw new Error(`Failed to copy file from ${sourcePath} to ${destinationPath}: ${error.message}`);
  }
}

async function getJpegFiles(directory) {
  try {
    const files = await fs.readdir(directory);
    return files.filter(file => {
      const ext = path.extname(file).toLowerCase();
      return ext === '.jpg' || ext === '.jpeg';
    });
  } catch (error) {
    throw new Error(`Failed to read directory ${directory}: ${error.message}`);
  }
}

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  
  return {
    year: year.toString(),
    month,
    dateString: `${year}-${month}-${day}-${hours}${minutes}${seconds}`
  };
}

function generateNewFilename(originalName, dateString) {
  const nameWithoutExt = path.parse(originalName).name;
  const ext = path.parse(originalName).ext;
  return `${dateString}_${nameWithoutExt}${ext}`;
}

module.exports = {
  createDirectoryIfNotExists,
  copyFile,
  getJpegFiles,
  formatDate,
  generateNewFilename
};