const path = require('path');
const { extractPhotoDate } = require('./utils/exifExtractor');
const { 
  createDirectoryIfNotExists, 
  copyFile, 
  getJpegFiles, 
  formatDate, 
  generateNewFilename 
} = require('./utils/fileUtils');

async function processPhotos(inputDir, outputDir) {
  console.log(`Processing photos from ${inputDir} to ${outputDir}`);
  
  const jpegFiles = await getJpegFiles(inputDir);
  
  if (jpegFiles.length === 0) {
    console.log('No JPEG files found in input directory');
    return;
  }

  console.log(`Found ${jpegFiles.length} JPEG file(s)`);

  let processed = 0;
  let skipped = 0;

  for (const filename of jpegFiles) {
    const inputFilePath = path.join(inputDir, filename);
    
    try {
      const photoDate = await extractPhotoDate(inputFilePath);
      const { year, month, dateString } = formatDate(photoDate);
      
      const yearDir = path.join(outputDir, year);
      const monthDir = path.join(yearDir, month);
      
      await createDirectoryIfNotExists(monthDir);
      
      const newFilename = generateNewFilename(filename, dateString);
      const outputFilePath = path.join(monthDir, newFilename);
      
      await copyFile(inputFilePath, outputFilePath);
      
      console.log(`✓ ${filename} → ${year}/${month}/${newFilename}`);
      processed++;
      
    } catch (error) {
      console.error(`✗ Skipping ${filename}: ${error.message}`);
      skipped++;
    }
  }

  console.log(`\nProcessing complete:`);
  console.log(`- Processed: ${processed} files`);
  console.log(`- Skipped: ${skipped} files`);
}

module.exports = {
  processPhotos
};