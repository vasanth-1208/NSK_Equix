from fastapi import FastAPI, UploadFile, File, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import pandas as pd
import io
import datetime

app = FastAPI(title="EquiX Educational Platform API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-Memory Database State Sync
COURSES_DB = [
    {
        "id": "crs-101",
        "name": "Linear Algebra & Vector Spaces",
        "thumbnailUrl": "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80",
        "description": "Comprehensive course covering matrix transformations, eigenvalues, and vector space geometry.",
        "difficulty": "Advanced",
        "estimatedDuration": "40 Hours",
        "lessonCount": 24,
        "exerciseCount": 120,
        "status": "Published",
        "createdAt": "2026-06-15T10:00:00Z",
        "updatedAt": "2026-07-28T14:30:00Z"
    },
    {
        "id": "crs-102",
        "name": "Differential Calculus & Rate of Change",
        "thumbnailUrl": "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80",
        "description": "Master derivative rules, limits, continuity, and optimization applications.",
        "difficulty": "Intermediate",
        "estimatedDuration": "35 Hours",
        "lessonCount": 18,
        "exerciseCount": 90,
        "status": "Published",
        "createdAt": "2026-05-10T08:00:00Z",
        "updatedAt": "2026-07-29T11:00:00Z"
    }
]

DATASETS_DB = [
    {
        "id": "ds-1",
        "datasetName": "Vector_Space_Matrix_Bank_2026.csv",
        "uploadedBy": "Dr. Aris Thorne",
        "uploadedDate": "2026-07-30",
        "courseName": "Linear Algebra & Vector Spaces",
        "topic": "Matrices",
        "subtopic": "Eigenvalues",
        "totalQuestions": 120,
        "status": "Active",
        "databaseSize": "3.4 MB"
    },
    {
        "id": "ds-2",
        "datasetName": "Calculus_Derivatives_Mastery_Bank.csv",
        "uploadedBy": "Dr. Aris Thorne",
        "uploadedDate": "2026-07-25",
        "courseName": "Differential Calculus",
        "topic": "Derivatives",
        "subtopic": "Power Rule",
        "totalQuestions": 85,
        "status": "Active",
        "databaseSize": "2.1 MB"
    }
]

STUDENTS_DB = [
  {
    "id": "std-1",
    "registerNumber": "EQX-2026-001",
    "name": "Sophia Montgomery",
    "email": "sophia.m@equix.edu",
    "avatarUrl": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    "currentCourses": ["Linear Algebra & Vector Spaces"],
    "averageScore": 96.2,
    "completionPercentage": 94.5,
    "currentTopic": "Matrix Diagonalization",
    "timeSpentHours": 48.5,
    "learningStreakDays": 19,
    "lastLogin": "2026-07-31T12:45:00Z",
    "xpPoints": 4850,
    "rank": 1,
    "weakTopics": ["Polar Coordinates"],
    "strongTopics": ["Eigenvalues", "Matrix Multiplication"],
    "moduleProgress": [
      { "moduleName": "Module 1: Vector Spaces", "progress": 100 },
      { "moduleName": "Module 2: Eigenvalues", "progress": 88 }
    ],
    "lessonProgress": [
      { "lessonName": "Lesson 1.1 Matrix Transformation", "progress": 100 }
    ],
    "quizAccuracy": 98.4,
    "exercisesCompleted": 140
  },
  {
    "id": "std-2",
    "registerNumber": "EQX-2026-002",
    "name": "Ethan Vance",
    "email": "ethan.v@equix.edu",
    "avatarUrl": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    "currentCourses": ["Differential Calculus"],
    "averageScore": 91.8,
    "completionPercentage": 88.2,
    "currentTopic": "Optimization Problems",
    "timeSpentHours": 42.0,
    "learningStreakDays": 14,
    "lastLogin": "2026-07-31T14:10:00Z",
    "xpPoints": 4210,
    "rank": 2,
    "weakTopics": ["Integration by Parts"],
    "strongTopics": ["Limits", "Chain Rule"],
    "moduleProgress": [
      { "moduleName": "Module 1: Limits & Continuity", "progress": 95 }
    ],
    "lessonProgress": [
      { "lessonName": "Lesson 1.1 Limit Axioms", "progress": 90 }
    ],
    "quizAccuracy": 92.1,
    "exercisesCompleted": 115
  }
]

class CourseCreateSchema(BaseModel):
  name: str
  thumbnailUrl: Optional[str] = "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80"
  description: Optional[str] = ""
  difficulty: Optional[str] = "Intermediate"
  estimatedDuration: Optional[str] = "30 Hours"
  lessonCount: Optional[int] = 0
  exerciseCount: Optional[int] = 0
  status: Optional[str] = "Draft"

@app.get("/")
def read_root():
    return {"platform": "EquiX Educational Platform", "status": "Online"}

# 1. COURSES ENDPOINTS
@app.get("/api/courses")
def get_courses():
    return COURSES_DB

@app.post("/api/courses")
def create_course(course: CourseCreateSchema):
    new_course = {
        "id": f"crs-{len(COURSES_DB) + 101}",
        "name": course.name,
        "thumbnailUrl": course.thumbnailUrl,
        "description": course.description,
        "difficulty": course.difficulty,
        "estimatedDuration": course.estimatedDuration,
        "lessonCount": course.lessonCount,
        "exerciseCount": course.exerciseCount,
        "status": course.status,
        "createdAt": datetime.datetime.utcnow().isoformat(),
        "updatedAt": datetime.datetime.utcnow().isoformat()
    }
    COURSES_DB.append(new_course)
    return new_course

@app.delete("/api/courses/{course_id}")
def delete_course(course_id: str):
    global COURSES_DB
    COURSES_DB = [c for c in COURSES_DB if c["id"] != course_id]
    return {"status": "deleted", "id": course_id}

# 2. DATASETS ENDPOINTS
@app.get("/api/datasets")
def get_datasets():
    return DATASETS_DB

@app.post("/api/datasets/upload")
async def upload_dataset(file: UploadFile = File(...), topic: str = Form("Mathematics")):
    contents = await file.read()
    df = pd.read_csv(io.BytesIO(contents))
    
    new_dataset = {
        "id": f"ds-{len(DATASETS_DB) + 1}",
        "datasetName": file.filename,
        "uploadedBy": "Dr. Aris Thorne",
        "uploadedDate": datetime.date.today().isoformat(),
        "topic": topic,
        "totalQuestions": len(df),
        "status": "Active",
        "databaseSize": f"{round(len(contents)/1024, 1)} KB"
    }
    DATASETS_DB.append(new_dataset)
    return new_dataset

@app.delete("/api/datasets/{dataset_id}")
def delete_dataset(dataset_id: str):
    global DATASETS_DB
    DATASETS_DB = [d for d in DATASETS_DB if d["id"] != dataset_id]
    return {"status": "deleted", "id": dataset_id}

# 3. STUDENTS ENDPOINTS
@app.get("/api/students")
def get_students():
    return STUDENTS_DB

@app.get("/api/students/{student_id}")
def get_student_details(student_id: str):
    student = next((s for s in STUDENTS_DB if s["id"] == student_id), None)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    return student

# 4. ANALYTICS DASHBOARD ENDPOINT
@app.get("/api/analytics/dashboard")
def get_analytics():
    return {
        "totalStudents": len(STUDENTS_DB),
        "totalCourses": len(COURSES_DB),
        "activeStudents": 18,
        "totalQuestionDatasets": len(DATASETS_DB),
        "averageCourseCompletion": 88.5,
        "averageScore": 92.4,
        "mostDifficultTopics": [
            {"topic": "Eigenvalue Diagonalization", "failRate": 26, "attempts": 420},
            {"topic": "Integration by Parts", "failRate": 22, "attempts": 510},
            {"topic": "Multivariable Optimization", "failRate": 18, "attempts": 380}
        ],
        "topPerformingStudents": [
            {"name": "Sophia Montgomery", "score": 96.2, "xp": 4850},
            {"name": "Ethan Vance", "score": 91.8, "xp": 4210}
        ],
        "courseCompletionTrends": [
            {"month": "May", "completion": 65},
            {"month": "Jun", "completion": 78},
            {"month": "Jul", "completion": 88.5}
        ],
        "questionAttemptStats": [
            {"day": "Mon", "attempts": 450, "successRate": 92},
            {"day": "Tue", "attempts": 620, "successRate": 89},
            {"day": "Wed", "attempts": 780, "successRate": 94},
            {"day": "Thu", "attempts": 910, "successRate": 91},
            {"day": "Fri", "attempts": 840, "successRate": 93}
        ]
    }

# 5. LEADERBOARD ENDPOINT
@app.get("/api/leaderboard")
def get_leaderboard():
    return [
        {
            "rank": 1,
            "studentId": "std-1",
            "studentName": "Sophia Montgomery",
            "avatarUrl": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
            "registerNumber": "EQX-2026-001",
            "xp": 4850,
            "averageScore": 96.2,
            "completionPercentage": 94.5,
            "exercisesCompleted": 140,
            "accuracy": 98.4,
            "streakDays": 19
        },
        {
            "rank": 2,
            "studentId": "std-2",
            "studentName": "Ethan Vance",
            "avatarUrl": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
            "registerNumber": "EQX-2026-002",
            "xp": 4210,
            "averageScore": 91.8,
            "completionPercentage": 88.2,
            "exercisesCompleted": 115,
            "accuracy": 92.1,
            "streakDays": 14
        }
    ]
