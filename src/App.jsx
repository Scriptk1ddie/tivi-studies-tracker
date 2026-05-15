import { useState, useMemo, useEffect } from "react";
import "./App.css";

const initialCourses = [
  {
    code: "TT00EN31",
    name: "Unix/Linux (Basics and Advanced)",
    credits: 8,
    source: "Moodle",
  },
  {
    code: "TT00EL92",
    name: "Tietoturvallisuuden perusteet",
    credits: 6,
    source: "Moodle",
  },
  {
    code: "TX00FK26",
    name: "Data Structures and Algorithms with Python",
    credits: 5,
    source: "Moodle",
  },
  {
    code: "TT00AB76",
    name: "Python-ohjelmointi",
    credits: 3,
    source: "Viope",
  },
  {
    code: "TX00GL99",
    name: "C Programming",
    credits: 5,
    source: "Moodle",
  },
  {
    code: "TT00FZ62",
    name: "CCNA Training Package",
    credits: 16,
    source: "Moodle",
  },
  {
    code: "TX00FN32",
    name: "Ethical Hacking",
    credits: 5,
    source: "Moodle",
  },
  {
    code: "TT00FS87",
    name: "Discovering entrepreneurship",
    credits: 1,
    source: "Moodle",
  },
  {
    code: "TT00ES66",
    name: "Lausekkeet ja yhtälöt",
    credits: 5,
    source: "Viope",
  },
  {
    code: "TT00ER82",
    name: "Insinöörifysiikka 1",
    credits: 5,
    source: "Viope",
  },
  {
    code: "TT00EM34",
    name: "Insinöörimatematiikka 1",
    credits: 5,
    source: "Viope",
  },
  {
    code: "TT00DV81",
    name: "Microsoft Azure Fundamentals",
    credits: 3,
    source: "Moodle",
  },
  {
    code: "TT00EW06",
    name: "Insinöörimatematiikka 2",
    credits: 5,
    source: "Viope",
  },
  {
    code: "TT00EW03",
    name: "Google Cloud Computing Fundamentals",
    credits: 6,
    source: "Viope",
  },
  {
    code: "TT00EV76",
    name: "Artificial Intelligence with Python",
    credits: 3,
    source: "Viope",
  },
  {
    code: "TT00DV43",
    name: "Javascript-perusteet",
    credits: 5,
    source: "Viope",
  },
  {
    code: "TT00EM31",
    name: "NodeJS",
    credits: 3,
    source: "Viope",
  },
  {
    code: "TT00EO88",
    name: "React.js fundamentals",
    credits: 3,
    source: "Viope",
  },
  {
    code: "TT00DV44",
    name: "SQL ja relaatiotietokannat",
    credits: 5,
    source: "Viope",
  },
  {
    code: "TT00AC49",
    name: "C#-ohjelmoinnin perusteet",
    credits: 4,
    source: "Viope",
  },
  {
    code: "TT00CC68",
    name: "IT Service Management",
    credits: 6,
    source: "Moodle",
  },
  {
    code: "TT00EW23",
    name: "Excel 365 -peruskäyttö",
    credits: 3,
    source: "Moodle",
  },
  {
    code: "TX00FD44",
    name: "Introduction to Operating Systems",
    credits: 5,
    source: "Moodle",
  },
  {
    code: "TT00EY83",
    name: "Unity Game Development",
    credits: 5,
    source: "Moodle",
  },
];

export default function App() {
  const [completed, setCompleted] = useState(() => {
    const saved = localStorage.getItem("courses-completed");
    return saved ? JSON.parse(saved) : {};
  });

  const [submitted, setSubmitted] = useState(() => {
    const saved = localStorage.getItem("courses-submitted");
    return saved ? JSON.parse(saved) : {};
  });

  const totalCompletedCredits = useMemo(() => {
    return initialCourses
      .filter((course) => completed[course.code])
      .reduce((sum, course) => sum + course.credits, 0);
  }, [completed]);

  const totalSubmittedCredits = useMemo(() => {
    return initialCourses
      .filter((course) => submitted[course.code])
      .reduce((sum, course) => sum + course.credits, 0);
  }, [submitted]);

  const toggleCourse = (code) => {
    setCompleted((prev) => ({
      ...prev,
      [code]: !prev[code],
    }));
  };

  const toggleSubmitted = (code) => {
    setSubmitted((prev) => ({
      ...prev,
      [code]: !prev[code],
    }));
  };

  useEffect(() => {
    localStorage.setItem("courses-completed", JSON.stringify(completed));
  }, [completed]);

  useEffect(() => {
    localStorage.setItem("courses-submitted", JSON.stringify(submitted));
  }, [submitted]);

  return (
    <div className="page">
      <div className="container">
        <h1>Study Progress Overview</h1>

        <div className="summary">
          <div>Completed credits: {totalCompletedCredits} cr / 120 cr</div>
          <div>Submitted credits: {totalSubmittedCredits} cr / 120 cr</div>
        </div>

        <table className="course-table">
          <thead>
            <tr>
              <th>Done (✔)</th>
              <th>Code</th>
              <th>Name</th>
              <th>Credits (cr)</th>
              <th>Platform</th>
              <th>Submitted</th>
            </tr>
          </thead>

          <tbody>
            {initialCourses.map((course) => {
              const isDone = completed[course.code];
              const isSubmitted = submitted[course.code];

              return (
                <tr
                  key={course.code}
                  className={`
                    row
                    ${isDone ? "done" : ""}
                    ${course.source === "Moodle" ? "moodle" : ""}
                    ${isSubmitted ? "submitted" : ""}
                  `}
                >
                  <td>
                    <input
                      type="checkbox"
                      checked={!!isDone}
                      onChange={() => toggleCourse(course.code)}
                    />
                  </td>

                  <td>{course.code}</td>
                  <td>{course.name}</td>
                  <td>{course.credits}</td>
                  <td>{course.source}</td>

                  <td>
                    <input
                      type="checkbox"
                      checked={!!isSubmitted}
                      onChange={() => toggleSubmitted(course.code)}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
