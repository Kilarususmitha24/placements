# 📹 Camera Display Fix Guide

## 🔧 Debug Steps for Camera Issues

### **Step 1: Basic Camera Test**
1. **Open**: `file:///Users/likki/Desktop/placements/placement-portal/camera-debug.html`
2. **Click**: "Start Camera" button
3. **Check**: Both video elements should show your camera feed
4. **Console**: Look for debug messages

### **Step 2: Main Application Test**
1. **Navigate**: `http://localhost:3000/mock-interview`
2. **Open Console**: F12 → Console tab
3. **Start Interview**: Click "Start Mock Interview"
4. **Allow Permissions**: When browser prompts for camera/microphone
5. **Check Logs**: Look for these messages:
   - `"=== Requesting camera access ==="`
   - `"=== Got stream ==="`
   - `"=== Setting video stream ==="`
   - `"=== Video metadata loaded ==="`
   - `"=== Attempting to play video ==="`
   - `"=== Video playing successfully ==="`

### **Step 3: Common Issues & Solutions**

**Issue: Camera Not Showing**
- **Check**: Browser console for error messages
- **Solution**: Ensure camera permissions are granted
- **Try**: Different browser (Chrome/Firefox/Safari)

**Issue: Black Video**
- **Check**: If `isVideoOn` state becomes true
- **Solution**: Camera might be blocked by another app

**Issue: Permissions Denied**
- **Check**: Browser settings for camera permissions
- **Solution**: Grant camera access and refresh page

### **Step 4: Enhanced Debug Features**

**Debug Page Features:**
- **Dual Video Display**: Original + Mirror effect
- **Device Enumeration**: Shows available cameras
- **Stream Information**: Track active stream status
- **Error Logging**: Comprehensive error messages

**Console Debug Commands:**
```javascript
// In browser console
navigator.mediaDevices.enumerateDevices().then(devices => console.log(devices))
```

## 🎯 Expected Working Behavior

**When Camera Works:**
1. ✅ Both video elements show live feed
2. ✅ Console shows success messages
3. ✅ `isVideoOn` state becomes `true`
4. ✅ Mirror effect shows natural self-view
5. ✅ No error messages in console

**Main Application:**
1. ✅ User video appears as background
2. ✅ AI avatar floats in corner
3. ✅ Status indicators show correct states
4. ✅ Speech recognition works for voice-to-text

## 🔍 Troubleshooting Checklist

**Browser Compatibility:**
- ✅ **Chrome**: Full support expected
- ✅ **Firefox**: Full support expected  
- ✅ **Safari**: May require HTTPS
- ✅ **Edge**: Full support expected

**System Requirements:**
- ✅ **Camera**: Must be available and accessible
- ✅ **Microphone**: Required for speech recognition
- ✅ **Permissions**: Must be granted by user
- ✅ **HTTPS**: May be required for some browsers

## 🚀 Quick Test Commands

**Run these tests in order:**

1. **Basic Test**: Open `camera-debug.html`
2. **Device Check**: List available cameras
3. **Stream Test**: Start camera and check video
4. **Main App**: Test in actual application
5. **Console Log**: Monitor all debug messages

## 📱 Mobile Considerations

**iOS Safari:**
- Requires user interaction to start camera
- May need HTTPS connection
- Camera permissions must be granted manually

**Android Chrome:**
- Camera permissions usually work well
- May need to tap to allow access
- Check for other camera apps

## 🎮 Success Indicators

**Working Camera Should Show:**
- ✅ Live video feed in main area
- ✅ Mirror effect (left-right flip)
- ✅ Console success messages
- ✅ Status indicators update correctly
- ✅ No error messages

**If Still Not Working:**
1. **Check Console**: Look for specific error messages
2. **Try Debug Page**: Test with simplified interface
3. **Browser Settings**: Verify camera permissions
4. **Restart Browser**: Clear any cached states
5. **Different Browser**: Try alternative browser

This guide will help identify and resolve camera display issues systematically!
