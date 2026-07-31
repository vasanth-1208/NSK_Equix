from sqlalchemy import (
    Column, Integer, String, Text, Numeric, Boolean, DateTime, ForeignKey, Enum as SQLEnum, ARRAY, JSON
)
from sqlalchemy.orm import declarative_base, relationship
from datetime import datetime
import enum

Base = declarative_base()

class DifficultyLevel(str, enum.Enum):
    Beginner = "Beginner"
    Intermediate = "Intermediate"
    Advanced = "Advanced"

class CourseStatus(str, enum.Enum):
    Draft = "Draft"
    Published = "Published"
    Archived = "Archived"

class QuestionType(str, enum.Enum):
    MCQ = "MCQ"
    Multiple_Select = "Multiple Select"
    Fill_in_Blank = "Fill in Blank"
    Integer = "Integer"
    True_False = "True False"
    Match_Following = "Match the Following"
    Graph_Question = "Graph Question"
    Equation_Input = "Equation Input"
    Geometry_Construction = "Geometry Construction"
    Short_Answer = "Short Answer"
    Descriptive = "Descriptive"

class BloomLevel(str, enum.Enum):
    Remembering = "Remembering"
    Understanding = "Understanding"
    Applying = "Applying"
    Analyzing = "Analyzing"
    Evaluating = "Evaluating"
    Creating = "Creating"

class Faculty(Base):
    __tablename__ = "faculty"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    email = Column(String(255), unique=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    department = Column(String(100), default="Mathematics")
    profile_picture_url = Column(Text)
    role = Column(String(50), default="Faculty")
    created_at = Column(DateTime, default=datetime.utcnow)
    
    courses = relationship("Course", back_populates="faculty")

class Course(Base):
    __tablename__ = "courses"
    id = Column(Integer, primary_key=True, index=True)
    faculty_id = Column(Integer, ForeignKey("faculty.id", ondelete="SET NULL"))
    name = Column(String(255), nullable=False)
    thumbnail_url = Column(Text)
    description = Column(Text)
    category = Column(String(100), default="General Mathematics")
    difficulty = Column(SQLEnum(DifficultyLevel), default=DifficultyLevel.Intermediate)
    grade = Column(Integer)
    estimated_duration = Column(String(50))
    lesson_count = Column(Integer, default=0)
    exercise_count = Column(Integer, default=0)
    quiz_count = Column(Integer, default=0)
    status = Column(SQLEnum(CourseStatus), default=CourseStatus.Draft)
    tags = Column(ARRAY(String))
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    faculty = relationship("Faculty", back_populates="courses")
    modules = relationship("CourseModule", back_populates="course", cascade="all, delete-orphan")

class CourseModule(Base):
    __tablename__ = "course_modules"
    id = Column(Integer, primary_key=True, index=True)
    course_id = Column(Integer, ForeignKey("courses.id", ondelete="CASCADE"))
    title = Column(String(255), nullable=False)
    description = Column(Text)
    order_index = Column(Integer, nullable=False)

    course = relationship("Course", back_populates="modules")
    lessons = relationship("Lesson", back_populates="module", cascade="all, delete-orphan")

class Lesson(Base):
    __tablename__ = "lessons"
    id = Column(Integer, primary_key=True, index=True)
    module_id = Column(Integer, ForeignKey("course_modules.id", ondelete="CASCADE"))
    title = Column(String(255), nullable=False)
    content = Column(Text)
    duration_minutes = Column(Integer, default=30)
    order_index = Column(Integer, nullable=False)

    module = relationship("CourseModule", back_populates="lessons")
    topics = relationship("Topic", back_populates="lesson", cascade="all, delete-orphan")

class Topic(Base):
    __tablename__ = "topics"
    id = Column(Integer, primary_key=True, index=True)
    lesson_id = Column(Integer, ForeignKey("lessons.id", ondelete="CASCADE"))
    name = Column(String(255), nullable=False)
    description = Column(Text)
    order_index = Column(Integer, nullable=False)

    lesson = relationship("Lesson", back_populates="topics")
    subtopics = relationship("Subtopic", back_populates="topic", cascade="all, delete-orphan")
    questions = relationship("QuestionBank", back_populates="topic")

class Subtopic(Base):
    __tablename__ = "subtopics"
    id = Column(Integer, primary_key=True, index=True)
    topic_id = Column(Integer, ForeignKey("topics.id", ondelete="CASCADE"))
    name = Column(String(255), nullable=False)
    description = Column(Text)
    order_index = Column(Integer, nullable=False)

    topic = relationship("Topic", back_populates="subtopics")
    questions = relationship("QuestionBank", back_populates="subtopic")

class QuestionBank(Base):
    __tablename__ = "question_bank"
    id = Column(Integer, primary_key=True, index=True)
    question_custom_id = Column(String(100), unique=True, nullable=False)
    topic_id = Column(Integer, ForeignKey("topics.id", ondelete="CASCADE"))
    subtopic_id = Column(Integer, ForeignKey("subtopics.id", ondelete="SET NULL"))
    difficulty = Column(SQLEnum(DifficultyLevel), nullable=False)
    question_type = Column(SQLEnum(QuestionType), nullable=False)
    question_text = Column(Text, nullable=False)
    explanation = Column(Text)
    marks = Column(Numeric(5, 2), default=1.0)
    recommended_time_seconds = Column(Integer, default=60)
    bloom_level = Column(SQLEnum(BloomLevel), default=BloomLevel.Applying)
    hints = Column(ARRAY(String))
    image_url = Column(Text)
    latex_code = Column(Text)
    geogebra_id = Column(String(100))
    tags = Column(ARRAY(String))
    created_by_faculty_id = Column(Integer, ForeignKey("faculty.id"))

    topic = relationship("Topic", back_populates="questions")
    subtopic = relationship("Subtopic", back_populates="questions")
    options = relationship("QuestionOption", back_populates="question", cascade="all, delete-orphan")

class QuestionOption(Base):
    __tablename__ = "question_options"
    id = Column(Integer, primary_key=True, index=True)
    question_id = Column(Integer, ForeignKey("question_bank.id", ondelete="CASCADE"))
    option_key = Column(String(1), nullable=False)
    option_text = Column(Text, nullable=False)
    is_correct = Column(Boolean, default=False)

    question = relationship("QuestionBank", back_populates="options")
