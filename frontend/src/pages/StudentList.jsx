import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import Button from "../components/Button";
import Toggle from "../components/Toggle";
import { studentsAPI, attendanceAPI } from "../services/api";
import "./StudentList.css";

const StudentList = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const today = new Date().toISOString().split("T")[0];

      // Fetch both students and today's attendance in parallel
      const [studentsRes, attendanceRes] = await Promise.all([
        studentsAPI.getAll(),
        attendanceAPI.getByDate(today),
      ]);

      if (studentsRes.data.success) {
        setStudents(studentsRes.data.students);

        // Create a map of existing attendance for today
        const existingAttendance = {};
        if (attendanceRes.data.success && attendanceRes.data.attendance) {
          attendanceRes.data.attendance.forEach((record) => {
            existingAttendance[record.student._id || record.student] =
              record.status === "Present";
          });
        }

        // Initialize attendance state
        const initialAttendance = {};
        studentsRes.data.students.forEach((student) => {
          // If record exists, use it; otherwise default to true (Present)
          if (existingAttendance.hasOwnProperty(student._id)) {
            initialAttendance[student._id] = existingAttendance[student._id];
          } else {
            initialAttendance[student._id] = true;
          }
        });
        setAttendance(initialAttendance);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setMessage("Failed to load students data");
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = (studentId) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: !prev[studentId],
    }));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setMessage("");

    try {
      // Convert attendance object to array format
      const attendanceRecords = Object.keys(attendance).map((studentId) => ({
        studentId,
        status: attendance[studentId] ? "Present" : "Absent",
      }));

      const response = await attendanceAPI.submit({
        attendanceRecords,
        date: new Date().toISOString(),
      });

      if (response.data.success) {
        setMessage("✅ Attendance submitted successfully!");
        setTimeout(() => {
          navigate("/summary");
        }, 1500);
      }
    } catch (error) {
      console.error("Error submitting attendance:", error);
      setMessage("❌ Failed to submit attendance. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const presentCount = Object.values(attendance).filter((val) => val).length;
  const absentCount = students.length - presentCount;

  if (loading) {
    return (
      <div className="loading-container">
        <div
          className="spinner"
          style={{ width: "48px", height: "48px" }}
        ></div>
        <p className="text-muted mt-2">Loading students...</p>
      </div>
    );
  }

  return (
    <div className="student-list-page">
      <div className="container fade-in">
        <div className="page-header">
          <div>
            <h1>Mark Attendance</h1>
            {user && (
              <p className="text-muted">
                {user.name} • Class {user.className} •{" "}
                {new Date().toLocaleDateString()}
              </p>
            )}
          </div>
          <div className="header-actions">
            <Button variant="secondary" onClick={() => navigate("/summary")}>
              📊 View Summary
            </Button>
            <Button variant="danger" onClick={handleLogout}>
              🚪 Logout
            </Button>
          </div>
        </div>

        {message && (
          <div
            className={`message ${
              message.includes("✅") ? "success-message" : "error-message"
            }`}
          >
            {message}
          </div>
        )}

        <div className="stats-grid">
          <Card className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-value">{students.length}</div>
            <div className="stat-label">Total Students</div>
          </Card>
          <Card className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-value">{presentCount}</div>
            <div className="stat-label">Present</div>
          </Card>
          <Card className="stat-card">
            <div className="stat-icon">❌</div>
            <div className="stat-value">{absentCount}</div>
            <div className="stat-label">Absent</div>
          </Card>
        </div>

        <Card title="Student List" className="students-card">
          {students.length === 0 ? (
            <p className="text-center text-muted">
              No students found in your class.
            </p>
          ) : (
            <div className="students-list">
              {students.map((student, index) => (
                <div key={student._id} className="student-item">
                  <div className="student-info">
                    <div className="student-avatar">
                      {student.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="student-details">
                      <h4 className="student-name">{student.name}</h4>
                      <p className="student-roll">
                        Roll No: {student.rollNumber}
                      </p>
                    </div>
                  </div>
                  <Toggle
                    checked={attendance[student._id]}
                    onChange={() => handleToggle(student._id)}
                  />
                </div>
              ))}
            </div>
          )}
        </Card>

        {students.length > 0 && (
          <div className="submit-section">
            <Button
              variant="success"
              size="lg"
              onClick={handleSubmit}
              loading={submitting}
              disabled={submitting}
              className="submit-button"
            >
              {submitting ? "Submitting..." : "✓ Submit Attendance"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentList;
