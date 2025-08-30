#!/usr/bin/env node

const { Command } = require('commander');
const { processPhotos } = require('./photoProcessor');
const package = require('../package.json');

const program = new Command();

program
  .name('photo-triage')
  .description('Organize JPEG photos by date from EXIF metadata')
  .version(package.version)
  .requiredOption('-i, --input <path>', 'input directory containing JPEG images')
  .requiredOption('-o, --output <path>', 'output directory for organized photos')
  .action(async (options) => {
    try {
      await processPhotos(options.input, options.output);
    } catch (error) {
      console.error('Error processing photos:', error.message);
      process.exit(1);
    }
  });

program.parse();