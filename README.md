<div align="center">

# MERN Stack Finals Prep

**Session-by-session notes and runnable code for CSC336 Web Technologies, COMSATS University Islamabad**

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)

[![Portfolio](https://img.shields.io/badge/Portfolio-Visit-111111?style=flat-square&logo=vercel&logoColor=white)](https://portfolio-muhammad-akif-naveed.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square)](https://www.linkedin.com/in/akif-naveed-malik30)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/AkifNaveed12)

[Notes](#notes) · [Code](#code) · [Run it](#run-it) · [Progress](#progress) · [Author](#author)

</div>

---

I'm Muhammad Akif Naveed, and this is where I'm preparing for my web development final. Each study session produces a PDF of notes, and I practise the ideas in small files that each focus on one concept.

The notes are written in a mix of **English and Roman Urdu**, with code examples, exam scenarios and practice questions.

## Notes

Four sessions, 47 short parts. Each session ends with a readiness test or exam practice.

| Session | Focus | Parts | PDF |
| :---: | --- | :---: | :---: |
| **1** | How MERN fits together, and modern JavaScript | 11 | [Open](notes/session_1_web_dev_notes.pdf) |
| **2** | React fundamentals | 10 | [Open](notes/session_2_web_dev_notes.pdf) |
| **3** | Props, events, state and forms | 12 | [Open](notes/session_3_web_dev_notes.pdf) |
| **4** | Hooks, API calls and shared state | 14 | [Open](notes/session_4_web_dev_notes.pdf) |

<details>
<summary><b>Session 1: MERN and modern JavaScript</b></summary>

- The journey of a request through a MERN application
- What MongoDB, Express, React and Node are each responsible for
- Frontend to backend communication over HTTP
- Objects and arrays, arrow functions, destructuring
- Spread and rest operators
- `map`, `filter` and `find`
- Import and export
- Promises and `async`/`await`

</details>

<details>
<summary><b>Session 2: React fundamentals</b></summary>

- Why React exists
- Creating a project with Vite, its files and dependencies
- Mounting and execution flow
- JSX syntax and expressions
- Virtual DOM and reconciliation
- Rendering approaches
- Functional components and composition
- Conditional and list rendering

</details>

<details>
<summary><b>Session 3: Props, events, state and forms</b></summary>

- Props, default props and `children`
- Prop drilling and callbacks
- Event handling, synthetic events and propagation
- `useState`, state updates and re-rendering
- Immutable object state and immutable array CRUD
- Controlled inputs and forms
- Validation and a mini CRUD form

</details>

<details>
<summary><b>Session 4: Hooks, API calls and shared state</b></summary>

- Rules of hooks
- `useEffect`, dependency arrays and cleanup
- API integration with Fetch and Axios
- `useRef`, `useMemo` and `useCallback`
- Lifting state up
- Context API and `useContext`
- Custom hooks, state managers and a reusable API hook

</details>

## Code

### JavaScript

| File | Practises |
| --- | --- |
| [`arrays.js`](javascript/arrays.js) | Arrays of objects: reading, updating, `push`, `length` |
| [`maps.js`](javascript/maps.js) | `map`, `filter` and `find` |

### React

Find a concept, open the matching file in [`react/react-prep/src`](react/react-prep/src).

| Concept | Files |
| --- | --- |
| Components and composition | [`Header`](react/react-prep/src/Header.jsx), [`Home`](react/react-prep/src/Home.jsx), [`Footer`](react/react-prep/src/Footer.jsx), [`ComponentName`](react/react-prep/src/ComponentName.jsx) |
| Props and default values | [`StudentCard`](react/react-prep/src/StudentCard.jsx), [`Product`](react/react-prep/src/Product.jsx) |
| The `children` prop | [`CardTest`](react/react-prep/src/CardTest.jsx) |
| Filtering and rendering lists | [`Card`](react/react-prep/src/Card.jsx) |
| Event handling | [`Event`](react/react-prep/src/Event.jsx), [`Students`](react/react-prep/src/Students.jsx), [`Anchor`](react/react-prep/src/Anchor.jsx) |
| `useState` | [`Counter`](react/react-prep/src/Counter.jsx), [`Quantity`](react/react-prep/src/Quantity.jsx) |
| Conditional rendering | [`Visible`](react/react-prep/src/Visible.jsx), [`App`](react/react-prep/src/App.jsx) |
| Immutable object updates | [`ObjectUpdate`](react/react-prep/src/ObjectUpdate.jsx), [`BookUpdate`](react/react-prep/src/BookUpdate.jsx), [`NestedObjUpdate`](react/react-prep/src/NestedObjUpdate.jsx) |
| Immutable array CRUD | [`CRUD`](react/react-prep/src/CRUD.jsx) |
| Controlled inputs and forms | [`controlledComponenet`](react/react-prep/src/controlledComponenet.jsx), [`MultipleInputs`](react/react-prep/src/MultipleInputs.jsx) |
| **Putting it together** | [`StudentManagementSystem`](react/react-prep/src/StudentManagementSystem.jsx): add and delete students, with validation and an empty state |

## Run it

You need [Node.js](https://nodejs.org/) (I use version 22) and Git.

```bash
git clone https://github.com/AkifNaveed12/web-dev-final-prep.git
cd web-dev-final-prep
```

**JavaScript exercises**

```bash
node javascript/arrays.js
node javascript/maps.js
```

**React app**

```bash
cd react/react-prep
npm install
npm run dev
```

Open the URL that Vite prints. The page shows the components mounted in [`App.jsx`](react/react-prep/src/App.jsx). Some exercises aren't mounted there; to try one, import it and add it to the JSX:

```jsx
import StudentManagementSystem from "./StudentManagementSystem.jsx";

// inside App's return
<StudentManagementSystem />
```

## Progress

| Topic | Notes | Code |
| --- | :---: | :---: |
| JavaScript essentials | ✅ | ✅ |
| React fundamentals | ✅ | ✅ |
| Props, events, state and forms | ✅ | ✅ |
| Hooks beyond `useState`, API calls, Context | ✅ | ⬜ |
| Node.js and Express | ⬜ | ⬜ |
| MongoDB | ⬜ | ⬜ |

Session 1 introduces the backend at overview level; dedicated Node, Express and MongoDB material isn't here yet.

## Author

**Muhammad Akif Naveed**<br>
Software Engineering student, COMSATS University Islamabad

[Portfolio](https://portfolio-muhammad-akif-naveed.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/akif-naveed-malik30) · [GitHub](https://github.com/AkifNaveed12)

If these notes help you prepare, consider giving the repo a ⭐. Good luck with your finals!
