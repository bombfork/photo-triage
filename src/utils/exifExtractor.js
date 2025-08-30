const exifr = require('exifr');

async function extractPhotoDate(filePath) {
  try {
    const exifData = await exifr.parse(filePath, {
      pick: ['DateTimeOriginal', 'DateTime', 'CreateDate']
    });

    if (!exifData) {
      throw new Error('No EXIF data found');
    }

    const photoDate = exifData.DateTimeOriginal || 
                      exifData.DateTime || 
                      exifData.CreateDate;

    if (!photoDate) {
      throw new Error('No date information found in EXIF data');
    }

    return new Date(photoDate);
  } catch (error) {
    throw new Error(`Failed to extract date from ${filePath}: ${error.message}`);
  }
}

module.exports = {
  extractPhotoDate
};