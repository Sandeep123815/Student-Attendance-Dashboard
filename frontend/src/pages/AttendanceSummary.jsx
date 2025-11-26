import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import Card from "../components/Card";
import Button from "../components/Button";
import { attendanceAPI } from "../services/api";
import "./AttendanceSummary.css";

const COLORS = ["#10b981", "#ef4444"];

const AttendanceSummary = () => {
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      const response = await attendanceAPI.getSummary();
      if (response.data.success) {
        setSummary(response.data);
      }
    } catch (error) {
      console.error("Error fetching summary:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div
          className="spinner"
          style={{ width: "48px", height: "48px" }}
        ></div>
        <p className="text-muted mt-2">Loading summary...</p>
      </div>
    );
  }

  if (!summary || !summary.summary) {
    return (
      <div className="container">
        <Card>
          <p className="text-center">No attendance data available yet.</p>
          <div className="text-center mt-3">
            <Button onClick={() => navigate("/students")}>
              Mark Attendance
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const pieData = [
    { name: "Present", value: summary.summary.presentCount },
    { name: "Absent", value: summary.summary.absentCount },
  ];

  return (
    <div className="summary-page">
      <div className="container fade-in">
        <div className="page-header">
          <div>
            <h1>📊 Attendance Summary</h1>
            {user && (
              <p className="text-muted">
                {user.name} • Class {user.className}
              </p>
            )}
          </div>
          <div className="header-actions">
            <Button variant="primary" onClick={() => navigate("/students")}>
              ✏️ Mark Attendance
            </Button>
            <Button variant="danger" onClick={handleLogout}>
              🚪 Logout
            </Button>
          </div>
        </div>

        <div className="stats-grid">
          <Card className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-value">{summary.summary.totalStudents}</div>
            <div className="stat-label">Total Students</div>
          </Card>
          <Card className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-value">{summary.summary.totalRecords}</div>
            <div className="stat-label">Total Records</div>
          </Card>
          <Card className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-value">{summary.summary.presentCount}</div>
            <div className="stat-label">Present</div>
          </Card>
          <Card className="stat-card">
            <div className="stat-icon">📈</div>
            <div className="stat-value">
              {summary.summary.overallPercentage}%
            </div>
            <div className="stat-label">Overall Attendance</div>
          </Card>
        </div>

        <div className="charts-grid">
          <Card title="Overall Attendance Distribution" className="chart-card">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {summary.dailyData && summary.dailyData.length > 0 && (
            <Card title="Daily Attendance Trend" className="chart-card">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={summary.dailyData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.1)"
                  />
                  <XAxis
                    dataKey="date"
                    stroke="#94a3b8"
                    tick={{ fill: "#94a3b8" }}
                  />
                  <YAxis stroke="#94a3b8" tick={{ fill: "#94a3b8" }} />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(15, 23, 42, 0.9)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="present" fill="#10b981" name="Present" />
                  <Bar dataKey="absent" fill="#ef4444" name="Absent" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          )}
        </div>

        {summary.studentStats && summary.studentStats.length > 0 && (
          <Card title="Student-wise Attendance" className="students-table-card">
            <div className="table-responsive">
              <table className="attendance-table">
                <thead>
                  <tr>
                    <th>Roll No</th>
                    <th>Student Name</th>
                    <th>Total Days</th>
                    <th>Present</th>
                    <th>Absent</th>
                    <th>Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {summary.studentStats.map((student) => (
                    <tr key={student.studentId}>
                      <td>{student.rollNumber}</td>
                      <td className="student-name-cell">{student.name}</td>
                      <td>{student.totalDays}</td>
                      <td className="present-cell">{student.presentDays}</td>
                      <td className="absent-cell">{student.absentDays}</td>
                      <td>
                        <div className="percentage-cell">
                          <span
                            className={`percentage-badge ${
                              student.percentage >= 75
                                ? "good"
                                : student.percentage >= 50
                                ? "average"
                                : "poor"
                            }`}
                          >
                            {student.percentage}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default AttendanceSummary;
