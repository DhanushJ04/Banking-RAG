def classify_document(
    filename: str
):

    filename = filename.lower()

    if "circular" in filename:
        return "circular"

    if "policy" in filename:
        return "policy"

    if "guideline" in filename:
        return "guideline"

    if "framework" in filename:
        return "framework"

    if "kyc" in filename:
        return "kyc"

    if "aml" in filename:
        return "aml"

    return "other"