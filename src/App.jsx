* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
}

.app-container {
  width: 100%;
}

/* Landing page with background image */
.landing-page {
  position: relative;
  height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.5s ease;
}

.landing-page.fade-out {
  display: none;
}

.background-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1920&auto=format&fit=crop');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: -1;
}

.background-image::after {
  content: '';
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
}

.content {
  display: flex;
  justify-content: space-around;
  align-items: center;
  width: 100%;
  padding: 40px;
  color: white;
}

.landing_content {
  text-align: center;
  width: 45%;
}

.landing_content h1 {
  font-size: 48px;
  margin-bottom: 10px;
}

.landing_content p {
  font-size: 24px;
  margin: 15px 0 30px;
}

.divider {
  width: 60px;
  height: 3px;
  background-color: #4CAF50;
  margin: 0 auto;
}

.get-started-button {
  padding: 15px 40px;
  font-size: 20px;
  background-color: #4CAF50;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.get-started-button:hover {
  background-color: #45a049;
}

.aboutus_container {
  width: 45%;
}
