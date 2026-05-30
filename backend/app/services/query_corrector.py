from spellchecker import SpellChecker

spell = SpellChecker()

# =========================
# BANKING TERMS
# =========================

BANKING_TERMS = {

    "RBI",
    "KYC",
    "AML",
    "NPCI",
    "UPI",
    "NRI",
    "IMPS",
    "NEFT",
    "RTGS",
    "CBS",
    "ATM",
    "POS",
    "CKYC",
    "PAN",
    "Aadhaar",
    "SWIFT",
    "IFSC",
    "MICR",
    "GST",
    "FD",
    "RD",
    "NBFC",
    "CRR",
    "SLR",
    "UIDAI",
    "SEBI",
    "IRDAI",

}


def correct_query(
    question: str
):

    words = question.split()

    corrected_words = []

    for word in words:

        # Remove punctuation for checking
        clean_word = (
            word.strip(".,?!:;()[]{}")
        )

        # Preserve banking terms
        if clean_word.upper() in {
            term.upper()
            for term in BANKING_TERMS
        }:

            corrected_words.append(
                word
            )

            continue

        corrected_word = (
            spell.correction(
                clean_word
            )
        )

        # Restore original if no suggestion
        if not corrected_word:

            corrected_words.append(
                word
            )

            continue

        # Preserve capitalization
        if clean_word.istitle():

            corrected_word = (
                corrected_word.capitalize()
            )

        corrected_words.append(
            corrected_word
        )

    return " ".join(
        corrected_words
    )