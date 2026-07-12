# Portfolio Contact Form Setup Guide (Firebase + EmailJS)

This guide walks you through setting up **Firebase Firestore** and **EmailJS** to make the contact form fully functional. Once set up, messages will be saved securely to your database, and you will receive an instant email notification in your Gmail inbox whenever someone submits a message.

---

## Part 1: Firebase Firestore Setup

### 1. Create a Firebase Project
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Click **Add project**, enter a name (e.g., `dushant-portfolio`), and click **Continue**.
3. You can disable Google Analytics for this project, then click **Create project**.

### 2. Set Up Cloud Firestore Database
1. In the left sidebar under the **Build** menu, click **Firestore Database**.
2. Click **Create database**.
3. Select your database location and click **Next**.
4. Start in **Production mode** (we will configure secure rules in the next step). Click **Create**.

### 3. Configure Security Rules
Security rules ensure that users can only submit messages, but cannot read or modify other people's submissions.
1. Click the **Rules** tab at the top of the Firestore dashboard.
2. Replace the existing rules with the following:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /contacts/{document} {
         // Allow anyone to submit a contact form
         allow create: if true;
         // Prevent anyone from reading, editing, or deleting entries from the client side
         allow read, update, delete: if false;
       }
     }
   }
   ```
3. Click **Publish**.

### 4. Create Web App Credentials
1. Click the **Project Overview** gear icon in the top-left sidebar and select **Project settings**.
2. Under the **General** tab, scroll down to the **Your apps** section and click the Web icon (`</>`).
3. Register your app with a nickname (e.g., `portfolio-web`) and click **Register app**.
4. Copy the keys from the generated `firebaseConfig` object and add them to your `.env` file:
   ```env
   VITE_FIREBASE_API_KEY="your_api_key"
   VITE_FIREBASE_AUTH_DOMAIN="your_auth_domain"
   VITE_FIREBASE_PROJECT_ID="your_project_id"
   VITE_FIREBASE_STORAGE_BUCKET="your_storage_bucket"
   VITE_FIREBASE_MESSAGING_SENDER_ID="your_messaging_sender_id"
   VITE_FIREBASE_APP_ID="your_app_id"
   ```

---

## Part 2: EmailJS Free Plan Setup

EmailJS allows you to send emails directly from the frontend client without maintaining a backend server. The Free Plan gives you **200 emails per month** for free.

### 1. Create an EmailJS Account
1. Sign up for a free account at [EmailJS](https://dashboard.emailjs.com/sign-up).

### 2. Connect Your Gmail Account (Email Service)
1. Go to the **Email Services** tab in the dashboard and click **Add New Service**.
2. Select **Gmail** from the list of personal services.
3. Click **Connect Account** and log in with your Gmail account.
4. Grant the required permissions and click **Create Service**.
5. Copy the generated **Service ID** (e.g. `service_xxxxxxx`) and add it to your `.env` file.

### 3. Create an Email Template
1. Go to the **Email Templates** tab and click **Create New Template**.
2. Set the **Subject** line to:
   ```text
   New Portfolio Contact - Dushant Sewatkar
   ```
3. Edit the email body (in the editor) to map the variables sent from the contact form:
   ```text
   You have received a new contact message from your portfolio website:

   Name: {{name}}
   Email Address: {{email}}

   Message:
   {{message}}

   Submitted At: {{time}}
   ```
4. On the right-hand panel:
   * **To Email**: Enter your Gmail address (where you want to receive notifications).
   * **From Name**: `Portfolio Contact Form`
5. Click **Save** in the top-right corner.
6. Copy the generated **Template ID** (e.g. `template_xxxxxxx`) and add it to your `.env` file.

### 4. Copy Your Public API Key
1. Go to the **Account** tab (or **API Keys** section depending on EmailJS UI updates) in the sidebar.
2. Under **Public Key**, copy your key (e.g., a long string of random characters).
3. Add it to your `.env` file:
   ```env
   VITE_EMAILJS_PUBLIC_KEY="your_public_key"
   ```

---

## Part 3: Apply the Configuration

1. In your project root, open the **[.env](file:///c:/Users/harsh/OneDrive/Desktop/dushant-portfolio/.env)** file.
2. Fill in all the keys you gathered above:
   ```env
   # Firebase Config
   VITE_FIREBASE_API_KEY="AIzaSy..."
   VITE_FIREBASE_AUTH_DOMAIN="dushant-portfolio.firebaseapp.com"
   VITE_FIREBASE_PROJECT_ID="dushant-portfolio"
   VITE_FIREBASE_STORAGE_BUCKET="dushant-portfolio.appspot.com"
   VITE_FIREBASE_MESSAGING_SENDER_ID="1234567890"
   VITE_FIREBASE_APP_ID="1:1234567890:web:abcdef..."

   # EmailJS Config
   VITE_EMAILJS_SERVICE_ID="service_..."
   VITE_EMAILJS_TEMPLATE_ID="template_..."
   VITE_EMAILJS_PUBLIC_KEY="usr_..."
   ```
3. Restart your Vite development server (`npm run dev`) so Vite loads the new environment variables.

### How notifications reach your phone:
Since all form submissions are emailed to your Gmail address, as long as your Gmail account is logged into your mobile phone with push notifications enabled, your phone will notify you instantly whenever someone fills out your contact form.
