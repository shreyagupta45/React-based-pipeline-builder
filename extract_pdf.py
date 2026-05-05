import pdfplumber

pdf_path = r'VectorShift - Frontend Technical Assessment Instructions.pdf'
with pdfplumber.open(pdf_path) as pdf:
    for page in pdf.pages:
        print(page.extract_text())
