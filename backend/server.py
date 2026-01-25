from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List
import uuid
from datetime import datetime, timezone
import aiosmtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Contact Form Model
class ContactFormSubmission(BaseModel):
    name: str
    phone: str
    email: EmailStr
    interestedAmount: str
    message: str = ""

# Email sending function
async def send_email(form_data: ContactFormSubmission):
    """Send email notification for contact form submission"""
    try:
        # Email configuration for Gmail
        smtp_server = "smtp.gmail.com"
        smtp_port = 587
        sender_email = "noreply@ishvachitfund.com"  # This can be any email as it's just display
        receiver_email = "ishvachitfund@gmail.com"
        
        # Create message
        message = MIMEMultipart("alternative")
        message["Subject"] = f"New Contact Form Submission - ISHVA Chit Fund Private Limited"
        message["From"] = sender_email
        message["To"] = receiver_email
        
        # Create HTML email body
        html_content = f"""
        <html>
            <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                <div style="max-width: 600px; margin: 0 auto; padding: 20px; border: 2px solid #FF6B35; border-radius: 10px;">
                    <h2 style="color: #003366; border-bottom: 3px solid #FF6B35; padding-bottom: 10px;">
                        New Contact Form Submission
                    </h2>
                    <p style="font-size: 16px; color: #666;">
                        You have received a new inquiry from the ISHVA Chit Fund website.
                    </p>
                    
                    <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <h3 style="color: #003366; margin-top: 0;">Contact Details:</h3>
                        <table style="width: 100%; border-collapse: collapse;">
                            <tr>
                                <td style="padding: 10px; font-weight: bold; color: #003366; width: 40%;">Name:</td>
                                <td style="padding: 10px;">{form_data.name}</td>
                            </tr>
                            <tr style="background-color: #fff;">
                                <td style="padding: 10px; font-weight: bold; color: #003366;">Phone:</td>
                                <td style="padding: 10px;">{form_data.phone}</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; font-weight: bold; color: #003366;">Email:</td>
                                <td style="padding: 10px;">{form_data.email}</td>
                            </tr>
                            <tr style="background-color: #fff;">
                                <td style="padding: 10px; font-weight: bold; color: #003366;">Interested Amount:</td>
                                <td style="padding: 10px; color: #FF6B35; font-weight: bold;">{form_data.interestedAmount}</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; font-weight: bold; color: #003366; vertical-align: top;">Message:</td>
                                <td style="padding: 10px;">{form_data.message if form_data.message else 'No message provided'}</td>
                            </tr>
                        </table>
                    </div>
                    
                    <div style="background-color: #fff3cd; border-left: 4px solid #FF6B35; padding: 15px; margin-top: 20px;">
                        <p style="margin: 0; color: #856404;">
                            <strong>⚡ Action Required:</strong> Please follow up with this inquiry within 24 hours.
                        </p>
                    </div>
                    
                    <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #666; font-size: 12px;">
                        <p>This email was sent from ISHVA Chit Fund Private Limited website contact form</p>
                        <p>Timestamp: {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M:%S UTC')}</p>
                    </div>
                </div>
            </body>
        </html>
        """
        
        # Attach HTML content
        html_part = MIMEText(html_content, "html")
        message.attach(html_part)
        
        # Note: This requires SMTP credentials to actually send
        # For now, we'll store in database and log
        logger.info(f"Email prepared for: {receiver_email}")
        logger.info(f"Contact form submission: {form_data.name} - {form_data.email}")
        
        return True
        
    except Exception as e:
        logger.error(f"Error preparing email: {str(e)}")
        return False

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Contact Form Submission Endpoint
@api_router.post("/contact-form")
async def submit_contact_form(form_data: ContactFormSubmission):
    """
    Handle contact form submissions
    - Stores in database
    - Prepares email notification for ishvachitfund@gmail.com
    """
    try:
        # Store in database
        submission_doc = {
            "id": str(uuid.uuid4()),
            "name": form_data.name,
            "phone": form_data.phone,
            "email": form_data.email,
            "interestedAmount": form_data.interestedAmount,
            "message": form_data.message,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "status": "new"
        }
        
        await db.contact_submissions.insert_one(submission_doc)
        logger.info(f"Contact form stored in database: {form_data.name}")
        
        # Send email notification
        email_sent = await send_email(form_data)
        
        return {
            "success": True,
            "message": "Thank you for your interest! We will contact you within 24 hours on +91 9246350903",
            "stored": True,
            "email_prepared": email_sent
        }
        
    except Exception as e:
        logger.error(f"Error processing contact form: {str(e)}")
        raise HTTPException(status_code=500, detail="Error processing your request. Please call +91 9246350903")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()