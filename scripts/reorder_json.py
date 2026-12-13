
import esprima
from pathlib import Path

folder = Path("../bios")
output_folder = folder / "reordered"
output_folder.mkdir(exist_ok=True)

preferred_order = [
  
        "lastName",
        "firstName",
        "middleName",
        "familyName",

        "title",

        "birthDate",
        "birthLocation",
        "deathDate",
        "deathLocation",

        "narrative",
        "references",

        "categories",

        "authors",
        "dateCreated",
        "editors",
        "dateEdited",
        "mostRecentEditNotes",

      "photos",
        "photoTitles",
        "photoHeights",

       "carouselMember",
        "addressFound",
        "workInProgress",
        "organization",
        "poc",

        "funFact",
        "funFactImage",

        "firstFact",
        "firstFactYear",

        "otherNotes"

]


def reorder_object(source, obj):
    offset = obj.range[0]

    properties = []
    for prop in obj.properties:
        key = prop.key.name if prop.key.type == "Identifier" else prop.key.value
        start = prop.range[0] - offset
        end = prop.range[1] - offset
        properties.append((key, source[start:end]))

    by_key = {key: chunk for key, chunk in properties}

    ordered = []
    used = set()

    for key in preferred_order:
        if key in by_key:
            ordered.append(by_key[key])
            used.add(key)

    for key, chunk in properties:
        if key not in used:
            ordered.append(chunk)

    return "{\n" + ",\n".join(ordered) + "\n}"

for filepath in folder.glob("*.js"):

    try:
        source = filepath.read_text(encoding="utf-8")

        # Find the array assignment, regardless of variable name
        tree = esprima.parseScript(source, range=True)

        replacements = []

        for statement in tree.body:
            if statement.type != "ExpressionStatement":
                continue

            expr = statement.expression

            if expr.type != "AssignmentExpression":
                continue

            if expr.right.type != "ArrayExpression":
                continue

            for element in expr.right.elements:
                if element.type == "ObjectExpression":
                    start, end = element.range
                    original = source[start:end]
                    updated = reorder_object(original, element)
                    replacements.append((start, end, updated))

        for start, end, updated in sorted(replacements, reverse=True):
            source = source[:start] + updated + source[end:]

        output_path = output_folder / filepath.name
        output_path.write_text(source, encoding="utf-8")

        print(f"SUCCESS: {filepath.name} - {len(replacements)} objects")

    except Exception as e:
        print(f"ERROR: {filepath.name}: {e}")

print("Finished!")
