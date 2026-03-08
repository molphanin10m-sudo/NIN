import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
apiKey: "AIzaSyBUNp0sWdFl5UXg3z7SiiX4J3FRUSJhN74",
  authDomain: "demon-31404.firebaseapp.com",
  databaseURL: "https://demon-31404-default-rtdb.firebaseio.com",
  projectId: "demon-31404",
  storageBucket: "demon-31404.firebasestorage.app",
  messagingSenderId: "925542631798",
  appId: "1:966337172033:web:685d0556697e107adeacc0",
  measurementId: "G-L9ZMF6BCJ4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };