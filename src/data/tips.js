// In-memory dataset of practical programming tips
const tips = [
  { id: 1, tip: "Name variables and functions after what they represent, not how they are implemented.", topic: "clean-code" },
  { id: 2, tip: "Always validate and sanitize incoming request data before using it.", topic: "api-design" },
  { id: 3, tip: "Return accurate HTTP status codes (such as 201 for created and 400 for bad input).", topic: "http" },
  { id: 4, tip: "Reproduce a bug reliably before changing code to fix it.", topic: "debugging" },
  { id: 5, tip: "Keep functions small and focused on a single responsibility.", topic: "architecture" },
  { id: 6, tip: "Never commit secret API keys or credentials to Git; use environment variables instead.", topic: "security" },
  { id: 7, tip: "Read error messages carefully—they usually point right to the file, line, or invalid field.", topic: "debugging" },
  { id: 8, tip: "Write clear README instructions so anyone can run your project on a fresh machine.", topic: "documentation" },
  { id: 9, tip: "Test edge cases like empty strings, invalid IDs, and missing fields.", topic: "testing" },
  { id: 10, tip: "Make small, descriptive Git commits as you complete each feature.", topic: "git" }
];

module.exports = tips;
