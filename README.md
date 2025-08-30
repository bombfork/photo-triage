# Photo Triage - JPEG Photo Organizer

A lightweight command-line tool that automatically organizes your JPEG photos by date using EXIF metadata.

## What does this tool do?

This tool reads the date information from your JPEG photos (stored in the photo's metadata) and organizes them into folders by year and month. For example:

**Before:**
```
photos/
├── IMG_001.jpg (taken on 2023-05-15)
├── vacation.jpg (taken on 2023-07-22)
└── family.jpg (taken on 2024-01-10)
```

**After:**
```
organized/
├── 2023/
│   ├── 05/
│   │   └── 2023-05-15-143022_IMG_001.jpg
│   └── 07/
│       └── 2023-07-22-091530_vacation.jpg
└── 2024/
    └── 01/
        └── 2024-01-10-165845_family.jpg
```

## Complete Setup Guide for Windows Users

### Step 1: Install Node.js

Node.js is a program that allows you to run JavaScript applications on your computer.

1. **Download Node.js:**
   - Go to [https://nodejs.org](https://nodejs.org)
   - Click the green button "Download Node.js (LTS)" - this downloads the most stable version
   - This will download a file named something like `node-v20.x.x-x64.msi`

2. **Install Node.js:**
   - Double-click the downloaded `.msi` file
   - Click "Next" through the installation wizard
   - Accept the license agreement
   - Keep all default settings (including "Add to PATH" - this is important!)
   - Click "Install" and wait for it to finish
   - Click "Finish"

3. **Verify the installation:**
   - Press `Windows Key + R` to open the Run dialog
   - Type `cmd` and press Enter to open Command Prompt
   - Type this command and press Enter: `node --version`
   - You should see something like `v20.11.0` (the numbers may be different)
   - Type: `npm --version`
   - You should see something like `10.2.4` (numbers may vary)
   - If you see version numbers, Node.js is installed correctly!

### Step 2: Download the Photo Triage Tool

1. **Download this project:**
   - If you have Git installed: Open Command Prompt and run:
     ```cmd
     git clone https://github.com/bombfork/photo-triage.git
     cd photo-triage
     ```
   - If you don't have Git: Download the project as a ZIP file and extract it to a folder like `C:\photo-triage`

2. **Navigate to the project folder:**
   - Open Command Prompt (Windows Key + R, type `cmd`, press Enter)
   - Navigate to where you extracted the files:
     ```cmd
     cd C:\photo-triage
     ```
   - Or if you put it somewhere else, replace `C:\photo-triage` with your actual path

### Step 3: Install the Tool's Dependencies

The tool needs some additional components to work. Install them with this command:

```cmd
npm install
```

This might take a minute or two. You'll see some text scrolling by - this is normal.

### Step 4: Prepare Your Photos

1. **Create your input folder:**
   - Create a folder somewhere on your computer with your JPEG photos
   - For example: `C:\Users\YourName\Pictures\ToOrganize`
   - Make sure it only contains `.jpg` or `.jpeg` files

2. **Create your output folder:**
   - Create an empty folder where you want the organized photos to go
   - For example: `C:\Users\YourName\Pictures\Organized`

## How to Use the Tool

### Basic Usage

Open Command Prompt and navigate to the photo-triage folder, then run:

```cmd
node src\index.js --input "C:\path\to\your\photos" --output "C:\path\to\organized\photos"
```

**Important:** Use quotes around paths that contain spaces!

### Real Example

Let's say your photos are in `C:\Users\John\Pictures\Vacation Photos` and you want to organize them into `C:\Users\John\Pictures\Organized`:

```cmd
node src\index.js --input "C:\Users\John\Pictures\Vacation Photos" --output "C:\Users\John\Pictures\Organized"
```

### What You'll See

When the tool runs, you'll see output like this:

```
Processing photos from C:\Users\John\Pictures\Vacation Photos to C:\Users\John\Pictures\Organized
Found 25 JPEG file(s)
✓ IMG_001.jpg → 2023/05/2023-05-15-143022_IMG_001.jpg
✓ vacation.jpg → 2023/07/2023-07-22-091530_vacation.jpg
✗ Skipping broken.jpg: No date information found in EXIF data

Processing complete:
- Processed: 24 files
- Skipped: 1 files
```

## Understanding the File Naming

The tool renames your photos to include the date and time they were taken:

- `2023-05-15-143022_IMG_001.jpg` means:
  - `2023-05-15`: Photo was taken on May 15, 2023
  - `143022`: Photo was taken at 14:30:22 (2:30:22 PM)
  - `IMG_001`: Original filename (without .jpg)
  - `.jpg`: File extension

## Troubleshooting

### "node is not recognized as an internal or external command"

This means Node.js isn't properly installed or isn't in your system's PATH.

**Solution:**
1. Restart your computer (sometimes the PATH doesn't update until restart)
2. If that doesn't work, reinstall Node.js making sure to check "Add to PATH" during installation

### "Cannot find module" errors

This means the dependencies aren't installed.

**Solution:**
1. Make sure you're in the correct folder (should contain `package.json`)
2. Run `npm install` again
3. Wait for it to complete before running the photo tool

### "No EXIF data found" or "No date information found"

Some photos don't contain date information, especially if they've been:
- Edited in photo editing software
- Downloaded from social media
- Screenshots

**Solution:** These files will be skipped automatically. The tool will tell you which files couldn't be processed.

### Photos appear with wrong dates

Sometimes the date in the photo's metadata is incorrect (wrong timezone, camera clock was wrong, etc.).

**Solution:** This is normal - the tool reads whatever date is stored in the photo. You may need to manually adjust some photos.

## Command Line Help

You can see all available options by running:

```cmd
node src\index.js --help
```

## Safety Notes

- **This tool copies your photos, it doesn't move them.** Your original photos remain untouched in their original location.
- **Always test with a few photos first** before processing your entire photo collection.
- **Make sure you have enough disk space** in your output folder for all the organized photos.

## Need Help?

If you run into issues:

1. Make sure Node.js is properly installed (`node --version` should work)
2. Make sure you're in the correct folder (should contain `src` folder and `package.json` file)
3. Make sure your input folder path is correct and contains JPEG files
4. Try with just a few photos first to test

## Technical Requirements

- **Operating System:** Windows 10 or newer
- **Node.js:** Version 18 or newer (automatically includes npm)
- **Disk Space:** Enough space to duplicate your photo collection
- **File Types:** Only JPEG files (.jpg, .jpeg) are supported
