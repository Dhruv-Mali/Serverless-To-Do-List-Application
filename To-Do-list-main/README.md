# 📋 Serverless To-Do List Application

A fully serverless task management web application built on AWS, featuring real-time CRUD operations with zero server management.

![AWS](https://img.shields.io/badge/AWS-Cloud-orange)
![Python](https://img.shields.io/badge/Python-3.12-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![License](https://img.shields.io/badge/License-MIT-green)

## 🌟 Features

- ✅ Create tasks with ID, name, description, and status
- ✅ View all tasks in a responsive table
- ✅ Delete tasks by ID
- ✅ Duplicate ID prevention
- ✅ Real-time updates
- ✅ 100% serverless architecture
- ✅ Auto-scaling and high availability

## 🏗️ Architecture

```
┌─────────────┐      ┌──────────────┐      ┌─────────────┐      ┌──────────────┐
│   Browser   │─────▶│  API Gateway │─────▶│   Lambda    │─────▶│  DynamoDB    │
│  (S3 Host)  │◀─────│   REST API   │◀─────│   Function  │◀─────│    Table     │
└─────────────┘      └──────────────┘      └─────────────┘      └──────────────┘
```

### AWS Services Used

| Service | Purpose |
|---------|---------|
| **Amazon S3** | Static website hosting (HTML, CSS, JS) |
| **API Gateway** | RESTful API endpoints (GET, POST, PUT, DELETE) |
| **AWS Lambda** | Serverless backend logic (Python 3.12) |
| **DynamoDB** | NoSQL database for task storage |

## 📁 Project Structure

```
To-Do-list-main/
├── FrontEnd/
│   ├── index.html          # Main UI structure
│   ├── script.js           # Frontend logic & API calls
│   └── styles.css          # Application styling
├── API Gateway/
│   ├── Template-for-GET-and-DELETE    # Mapping template for GET/DELETE
│   └── Template-for-POST-and-Put      # Mapping template for POST/PUT
├── To-do-Lambda-Function.py           # Backend Lambda function
├── Bucket-Policy.txt                  # S3 public access policy
└── README.md                          # This file
```

## 🚀 Deployment Guide

### Prerequisites

- AWS Account ([Sign up here](https://aws.amazon.com))
- Basic knowledge of AWS Console

### Step 1: Create DynamoDB Table

1. Navigate to **DynamoDB** in AWS Console
2. Click **Create table**
3. Configure:
   - **Table name:** `Tasks`
   - **Partition key:** `TaskID` (String)
4. Click **Create table**

### Step 2: Deploy Lambda Function

1. Go to **AWS Lambda** → **Create function**
2. Configure:
   - **Function name:** `ToDoFunction`
   - **Runtime:** Python 3.12
3. Copy code from `To-do-Lambda-Function.py` into the editor
4. Click **Deploy**
5. Add DynamoDB permissions:
   - Go to **Configuration** → **Permissions**
   - Click the role name → **Add permissions** → **Attach policies**
   - Attach: `AmazonDynamoDBFullAccess`

### Step 3: Create API Gateway

1. Navigate to **API Gateway** → **Create API**
2. Choose **REST API** → **Build**
3. Configure:
   - **API name:** `ToDoAPI`
   - **Endpoint Type:** Regional

#### Create Resource

4. Click **Actions** → **Create Resource**
   - **Resource Name:** `tasks`

#### Create Methods (Repeat for each)

**For GET Method:**
5. Select `/tasks` → **Actions** → **Create Method** → **GET**
6. Configure:
   - **Integration type:** Lambda Function
   - **Lambda Function:** `ToDoFunction`
   - **Use Lambda Proxy integration:** ❌ UNCHECKED
7. Click **Integration Request** → **Mapping Templates**
   - Add template: `application/json`
   - Paste content from `API Gateway/Template-for-GET-and-DELETE`

**For POST Method:**
8. Repeat steps 5-7, but:
   - Choose **POST** method
   - Use template from `API Gateway/Template-for-POST-and-Put`

**For PUT Method:**
9. Same as POST, but choose **PUT** method

**For DELETE Method:**
10. Same as GET, but choose **DELETE** method

#### Enable CORS

11. Select `/tasks` → **Actions** → **Enable CORS**
12. Check all methods → **Enable CORS and replace existing CORS headers**

#### Deploy API

13. **Actions** → **Deploy API**
    - **Deployment stage:** [New Stage]
    - **Stage name:** `Prod`
14. **Copy the Invoke URL** (e.g., `https://xxxxx.execute-api.us-east-1.amazonaws.com/Prod`)

### Step 4: Configure Frontend

1. Open `FrontEnd/script.js`
2. Update line 1 with your API URL:
   ```javascript
   const apiUrl = "https://YOUR-API-ID.execute-api.YOUR-REGION.amazonaws.com/Prod/tasks";
   ```
   ⚠️ **Important:** Add `/tasks` at the end!

### Step 5: Deploy to S3

1. Go to **Amazon S3** → **Create bucket**
2. Configure:
   - **Bucket name:** `my-todo-app-unique-name` (must be globally unique)
   - **Uncheck** "Block all public access"
   - Acknowledge the warning
3. Upload all files from `FrontEnd/` folder
4. Enable **Static website hosting**:
   - Go to **Properties** → **Static website hosting** → **Edit**
   - **Enable** → **Index document:** `index.html`
5. Add bucket policy:
   - Go to **Permissions** → **Bucket policy** → **Edit**
   - Paste content from `Bucket-Policy.txt` (replace bucket name)

### Step 6: Access Your Application

Open the **S3 website endpoint URL** in your browser!

## 🎮 Usage

### Add a Task
1. Enter task name in the input field
2. Click **"Add a Task"**
3. Provide Task ID, Description, and Status when prompted

### View All Tasks
1. Click **"Get All Tasks"** button
2. Tasks display in a table with all details

### Delete a Task
1. Enter Task ID in the delete field
2. Click **"Delete Task"**

## 🔧 API Endpoints

| Method | Endpoint | Description | Parameters |
|--------|----------|-------------|------------|
| GET | `/tasks?TaskID=all` | Retrieve all tasks | `TaskID=all` |
| GET | `/tasks?TaskID={id}` | Retrieve specific task | `TaskID` (string) |
| POST | `/tasks` | Create new task | Body: `{TaskID, TaskName, TaskDescription, TaskStatus}` |
| PUT | `/tasks` | Update existing task | Body: `{TaskID, TaskName, TaskDescription, TaskStatus}` |
| DELETE | `/tasks?TaskID={id}` | Delete task | `TaskID` (string) |

## 📊 Data Model

### DynamoDB Table: Tasks

| Attribute | Type | Description |
|-----------|------|-------------|
| TaskID | String | Primary key, unique identifier |
| TaskName | String | Task title/name |
| TaskDescription | String | Detailed task description |
| TaskStatus | String | Current status (e.g., "Pending", "Completed") |

## 💰 Cost Estimation

### AWS Free Tier (First 12 months)

| Service | Free Tier | Estimated Cost |
|---------|-----------|----------------|
| Lambda | 1M requests/month | $0 |
| API Gateway | 1M requests/month | $0 |
| DynamoDB | 25GB storage + 25 RCU/WCU | $0 |
| S3 | 5GB storage + 20K GET requests | $0 |

**Total Monthly Cost:** $0 (within free tier limits)

## 🔒 Security Considerations

⚠️ **Current Implementation:**
- CORS set to `*` (allows all origins)
- No authentication/authorization
- Public API endpoints

🔐 **Production Recommendations:**
1. Implement **AWS Cognito** for user authentication
2. Restrict CORS to specific domains
3. Add **API Gateway API Keys** or **IAM authorization**
4. Enable **CloudWatch Logs** for monitoring
5. Implement **rate limiting** to prevent abuse
6. Use **AWS WAF** for additional security

## 🐛 Troubleshooting

### "Failed to fetch tasks"
- ✅ Verify CORS is enabled on API Gateway
- ✅ Check API URL ends with `/tasks`
- ✅ Ensure API is deployed to `Prod` stage
- ✅ Verify Lambda has DynamoDB permissions

### "Missing Authentication Token"
- ✅ Confirm API Gateway resource path is `/tasks`
- ✅ Re-deploy API Gateway

### Lambda Errors
- ✅ Check CloudWatch Logs for detailed errors
- ✅ Verify DynamoDB table name is exactly `Tasks`
- ✅ Ensure IAM role has DynamoDB permissions

## 🚀 Future Enhancements

- [ ] Add task editing functionality (UI for PUT method)
- [ ] Implement user authentication with AWS Cognito
- [ ] Add task filtering and search
- [ ] Implement task priority levels
- [ ] Add due dates and reminders
- [ ] Create mobile-responsive design improvements
- [ ] Add task categories/tags
- [ ] Implement data export (CSV/JSON)
- [ ] Add dark mode theme

## 📝 Technical Details

### Lambda Function
- **Runtime:** Python 3.12
- **Handler:** `lambda_handler`
- **Memory:** 128 MB (default)
- **Timeout:** 3 seconds (default)
- **Dependencies:** `boto3` (AWS SDK)

### API Gateway
- **Type:** REST API
- **Integration:** Lambda (non-proxy)
- **CORS:** Enabled
- **Stage:** Prod

### Frontend
- **Framework:** Vanilla JavaScript (ES6)
- **Styling:** Custom CSS
- **API Communication:** Fetch API

## 📄 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2024

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Contact

For questions or support, please open an issue in the repository.

## 🙏 Acknowledgments

- AWS Documentation
- AWS Free Tier
- Serverless Architecture Patterns

---

**Built with ❤️ using AWS Serverless Technologies**
