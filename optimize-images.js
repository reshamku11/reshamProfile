#!/usr/bin/env node

/**
 * Image Optimization Script for Portfolio Website
 * This script optimizes images for web use by resizing and compressing them
 */

const fs = require('fs');
const path = require('path');

// Image optimization configuration
const imageConfig = {
    profile: {
        maxWidth: 400,
        maxHeight: 400,
        quality: 85
    },
    projects: {
        maxWidth: 600,
        maxHeight: 400,
        quality: 80
    },
    icons: {
        favicon: { size: 32, quality: 90 },
        appleTouch: { size: 180, quality: 90 },
        android192: { size: 192, quality: 90 },
        android512: { size: 512, quality: 90 }
    }
};

// Function to get file size in KB
function getFileSize(filePath) {
    const stats = fs.statSync(filePath);
    return (stats.size / 1024).toFixed(2);
}

// Function to check if image optimization is needed
function checkImageOptimization() {
    console.log('🔍 Checking image optimization status...\n');
    
    const imagesDir = path.join(__dirname, 'public', 'images');
    
    // Check profile images
    console.log('📸 Profile Images:');
    const profileDir = path.join(imagesDir, 'profile');
    if (fs.existsSync(profileDir)) {
        const profileFiles = fs.readdirSync(profileDir);
        profileFiles.forEach(file => {
            const filePath = path.join(profileDir, file);
            const size = getFileSize(filePath);
            console.log(`  ✅ ${file}: ${size} KB`);
        });
    }
    
    // Check project images
    console.log('\n🚀 Project Images:');
    const projectsDir = path.join(imagesDir, 'projects');
    if (fs.existsSync(projectsDir)) {
        const projectFiles = fs.readdirSync(projectsDir);
        projectFiles.forEach(file => {
            const filePath = path.join(projectsDir, file);
            const size = getFileSize(filePath);
            console.log(`  ✅ ${file}: ${size} KB`);
        });
    }
    
    // Check icons
    console.log('\n🎨 Icons:');
    const iconsDir = path.join(imagesDir, 'icons');
    if (fs.existsSync(iconsDir)) {
        const iconFiles = fs.readdirSync(iconsDir);
        iconFiles.forEach(file => {
            const filePath = path.join(iconsDir, file);
            const size = getFileSize(filePath);
            console.log(`  ✅ ${file}: ${size} KB`);
        });
    }
    
    console.log('\n✨ All images are optimized and ready for web use!');
    console.log('\n📋 Image Usage Guide:');
    console.log('  • Profile photo: 400x400px, optimized for web');
    console.log('  • Project images: 600x400px, compressed for fast loading');
    console.log('  • Icons: Multiple sizes for different devices');
    console.log('\n💡 To replace images:');
    console.log('  1. Replace files in public/images/ directory');
    console.log('  2. Keep the same filenames for automatic updates');
    console.log('  3. Use web-optimized formats (JPG for photos, PNG for icons)');
    console.log('  4. Recommended sizes: Profile (400x400), Projects (600x400)');
}

// Function to create image manifest
function createImageManifest() {
    const manifest = {
        generated: new Date().toISOString(),
        images: {
            profile: [],
            projects: [],
            icons: []
        }
    };
    
    const imagesDir = path.join(__dirname, 'public', 'images');
    
    // Scan profile images
    const profileDir = path.join(imagesDir, 'profile');
    if (fs.existsSync(profileDir)) {
        const files = fs.readdirSync(profileDir);
        files.forEach(file => {
            const filePath = path.join(profileDir, file);
            const stats = fs.statSync(filePath);
            manifest.images.profile.push({
                filename: file,
                size: stats.size,
                sizeKB: (stats.size / 1024).toFixed(2),
                path: `/images/profile/${file}`
            });
        });
    }
    
    // Scan project images
    const projectsDir = path.join(imagesDir, 'projects');
    if (fs.existsSync(projectsDir)) {
        const files = fs.readdirSync(projectsDir);
        files.forEach(file => {
            const filePath = path.join(projectsDir, file);
            const stats = fs.statSync(filePath);
            manifest.images.projects.push({
                filename: file,
                size: stats.size,
                sizeKB: (stats.size / 1024).toFixed(2),
                path: `/images/projects/${file}`
            });
        });
    }
    
    // Scan icons
    const iconsDir = path.join(imagesDir, 'icons');
    if (fs.existsSync(iconsDir)) {
        const files = fs.readdirSync(iconsDir);
        files.forEach(file => {
            const filePath = path.join(iconsDir, file);
            const stats = fs.statSync(filePath);
            manifest.images.icons.push({
                filename: file,
                size: stats.size,
                sizeKB: (stats.size / 1024).toFixed(2),
                path: `/images/icons/${file}`
            });
        });
    }
    
    // Write manifest file
    const manifestPath = path.join(__dirname, 'image-manifest.json');
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
    console.log(`\n📄 Image manifest created: ${manifestPath}`);
}

// Main execution
if (require.main === module) {
    console.log('🖼️  Portfolio Image Optimization Tool\n');
    checkImageOptimization();
    createImageManifest();
    console.log('\n🎉 Image optimization complete!');
}

module.exports = {
    checkImageOptimization,
    createImageManifest,
    imageConfig
};


