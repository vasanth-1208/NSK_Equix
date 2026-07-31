import pandas as pd
import re
from typing import Dict, List, Any, Tuple

REQUIRED_COLUMNS = [
    "Question_ID", "Topic", "Subtopic", "Difficulty", "Question_Type",
    "Question", "Option_A", "Option_B", "Option_C", "Option_D",
    "Correct_Answer", "Explanation", "Marks", "Time", "Bloom_Level",
    "Hints", "Image_URL", "Latex", "Tags"
]

VALID_DIFFICULTIES = {"Beginner", "Intermediate", "Advanced"}
VALID_BLOOM_LEVELS = {"Remembering", "Understanding", "Applying", "Analyzing", "Evaluating", "Creating"}
VALID_QUESTION_TYPES = {
    "MCQ", "Multiple Select", "Fill in Blank", "Integer", "True False",
    "Match the Following", "Graph Question", "Equation Input",
    "Geometry Construction", "Short Answer", "Descriptive"
}

def validate_latex(latex_str: str) -> bool:
    if not latex_str or pd.isna(latex_str):
        return True
    # Check for basic balanced delimiters like $, \[, \], \(, \)
    single_dollar_count = latex_str.count('$') - (latex_str.count('$$') * 2)
    if single_dollar_count % 2 != 0:
        return False
    if latex_str.count('\\(') != latex_str.count('\\)'):
        return False
    if latex_str.count('\\[') != latex_str.count('\\]'):
        return False
    return True

def validate_url(url_str: str) -> bool:
    if not url_str or pd.isna(url_str) or str(url_str).strip() == "":
        return True
    regex = re.compile(
        r'^(?:http|ftp)s?://' # http:// or https://
        r'(?:(?:[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?\.)+(?:[A-Z]{2,6}\.?|[A-Z0-9-]{2,}\.?)|' # domain...
        r'localhost|' # localhost...
        r'\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})' # ...or ip
        r'(?::\d+)?' # optional port
        r'(?:/?|[/?]\S+)$', re.IGNORECASE)
    return re.match(regex, str(url_str)) is not None

def process_and_validate_csv(df: pd.DataFrame) -> Dict[str, Any]:
    errors: List[Dict[str, Any]] = []
    rows_data: List[Dict[str, Any]] = []
    
    # 1. Check Missing Columns
    missing_cols = [col for col in REQUIRED_COLUMNS if col not in df.columns]
    if missing_cols:
        return {
            "status": "FATAL_ERROR",
            "message": f"Missing required columns: {', '.join(missing_cols)}",
            "errors": [{"row": 0, "column": "Header", "error": f"Missing required columns: {', '.join(missing_cols)}"}],
            "total_rows": 0,
            "valid_rows": 0,
            "failed_rows": 0,
            "data": []
        }

    seen_question_ids = set()

    for idx, row in df.iterrows():
        row_num = idx + 2 # 1-indexed header + row index
        row_errors = []

        q_id = str(row.get("Question_ID", "")).strip()
        q_type = str(row.get("Question_Type", "")).strip()
        diff = str(row.get("Difficulty", "")).strip()
        bloom = str(row.get("Bloom_Level", "")).strip()
        answer = str(row.get("Correct_Answer", "")).strip()
        question_text = str(row.get("Question", "")).strip()
        latex = str(row.get("Latex", "")).strip()
        img_url = str(row.get("Image_URL", "")).strip()

        # Check Duplicate Question IDs
        if not q_id:
            row_errors.append({"row": row_num, "column": "Question_ID", "error": "Missing Question_ID"})
        elif q_id in seen_question_ids:
            row_errors.append({"row": row_num, "column": "Question_ID", "error": f"Duplicate Question_ID: {q_id}"})
        else:
            seen_question_ids.add(q_id)

        # Check Difficulty
        if diff not in VALID_DIFFICULTIES:
            row_errors.append({"row": row_num, "column": "Difficulty", "error": f"Invalid Difficulty '{diff}'. Allowed: Beginner, Intermediate, Advanced"})

        # Check Bloom Level
        if bloom and bloom not in VALID_BLOOM_LEVELS:
            row_errors.append({"row": row_num, "column": "Bloom_Level", "error": f"Invalid Bloom Level '{bloom}'"})

        # Check Question Text
        if not question_text:
            row_errors.append({"row": row_num, "column": "Question", "error": "Question text cannot be empty"})

        # Check Question Type
        if q_type not in VALID_QUESTION_TYPES:
            row_errors.append({"row": row_num, "column": "Question_Type", "error": f"Invalid Question_Type '{q_type}'"})

        # Check Options for MCQ / Multiple Select
        opt_a = str(row.get("Option_A", "")).strip()
        opt_b = str(row.get("Option_B", "")).strip()
        if q_type in ["MCQ", "Multiple Select"]:
            if not opt_a or not opt_b:
                row_errors.append({"row": row_num, "column": "Option_A/B", "error": "MCQ and Multiple Select require at least Option_A and Option_B"})
            if q_type == "MCQ" and answer not in ["A", "B", "C", "D"]:
                row_errors.append({"row": row_num, "column": "Correct_Answer", "error": f"Invalid MCQ Correct_Answer '{answer}'. Must be A, B, C, or D"})

        # Check LaTeX syntax
        if latex and not validate_latex(latex):
            row_errors.append({"row": row_num, "column": "Latex", "error": "Invalid or unbalanced LaTeX delimiters"})

        # Check Image URL
        if img_url and not validate_url(img_url):
            row_errors.append({"row": row_num, "column": "Image_URL", "error": f"Invalid Image URL: {img_url}"})

        errors.extend(row_errors)

        row_dict = row.to_dict()
        row_dict["_row"] = row_num
        row_dict["_has_error"] = len(row_errors) > 0
        row_dict["_errors"] = [e["error"] for e in row_errors]
        rows_data.append(row_dict)

    total_rows = len(df)
    failed_rows = len(set(e["row"] for e in errors))
    valid_rows = total_rows - failed_rows

    return {
        "status": "VALIDATED" if failed_rows == 0 else "PARTIAL_VALIDATED",
        "total_rows": total_rows,
        "valid_rows": valid_rows,
        "failed_rows": failed_rows,
        "errors": errors,
        "data": rows_data
    }
