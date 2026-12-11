# DomiGrade — SGPA & CGPA Calculator

A responsive, light-theme SGPA calculator prototype for the subject structure supplied by the user.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in Chrome/Edge, or use VS Code Live Server.
3. Enter marks and choose Separate Credits or Combined Credits.

No backend or installation is required for the current browser prototype.

## Subject structure configured
- FOCP, Mathematics, Chemistry, Basic Mechanical: CIE 1 /20, CIE 2 /20, CIE 3 /10, Endsem /50, Internal /25 = 125.
- CSHV, IKS, DTIL: CIE 1 /20, CIE 2 /20, CIE 3 /10, Internal /25 = 75.
- Credits: first four subjects 3+1; last three subjects 1+1. Total = 22.

## Validation
Only whole numbers from 0 through each field's maximum are accepted. Incomplete subjects are not included in SGPA until all applicable fields have values. Semester saving requires all seven subjects to be complete.

## Important grading note
The grade boundaries are editable placeholders (O 90%, A+ 80%, A 70%, B+ 60%, B 50%, C 40%, F below 40%). These are NOT confirmed official AIT grading rules. Set the official institute grade-point scale before relying on the calculated SGPA.

## Data storage
Saved semester summaries use browser LocalStorage on the current device/browser. They do not automatically sync between devices. Clearing browser site data may remove them.

## Hosting
Upload the extracted project files (index.html, style.css, app.js) to Netlify Drop: https://app.netlify.com/drop

## C++ / WebAssembly status
`cpp/sgpa_engine.cpp` contains a C++ calculation-engine starting point. The current instantly runnable website uses equivalent JavaScript calculations so it works without a backend or a WebAssembly compiler setup. To make C++ the live browser engine, compile and bind the C++ functions with Emscripten and replace the calculation calls in `app.js`. Do not describe this current prototype as already executing C++ in the browser.


## DomiGrade updates
- DomiGrade branding and a richer premium outer lavender/pink gradient; the inner cards retain their original styling.
- Each subject card now shows its live percentage while marks are entered and its grade point once all required marks are complete.
- The result table includes subject-wise percentage.
- Mouse-wheel scrolling over number fields no longer changes their values; number spinner controls are hidden.
- Grade points still depend on the editable placeholder grade boundaries and selected credit mode. Confirm official AIT grading rules before relying on results.
