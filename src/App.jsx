import React, { useState } from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from "chart.js";
import "./App.css";

ChartJS.register(Title, Tooltip, Legend, ArcElement);

const employeesData = [
  { id: 1, name: "Ali Valiyev", enter: "08:30", exit: "17:30", workedHours: 9 },
  { id: 2, name: "Bekzod Karimov", enter: "09:00", exit: "18:00", workedHours: 9 },
  { id: 3, name: "Dilshod Sobirov", enter: "-", exit: "-", workedHours: 0 },
  { id: 4, name: "Madina Qodirova", enter: "08:45", exit: "17:45", workedHours: 9 },
  { id: 5, name: "Aziz Xolmatov", enter: "-", exit: "-", workedHours: 0 },
  { id: 6, name: "Umidjon Rashidov", enter: "09:15", exit: "18:15", workedHours: 9 },
  { id: 7, name: "Zokir Abdullayev", enter: "-", exit: "-", workedHours: 0 },
  { id: 8, name: "Nodira Ismoilova", enter: "08:50", exit: "17:50", workedHours: 9 },
  { id: 9, name: "Sherzod Tursunov", enter: "-", exit: "-", workedHours: 0 },
  { id: 10, name: "Lola Anvarova", enter: "09:05", exit: "18:05", workedHours: 9 },
  { id: 11, name: "Hasan Eshmatov", enter: "08:40", exit: "17:40", workedHours: 9 },
  { id: 12, name: "Zarina Xakimova", enter: "-", exit: "-", workedHours: 0 },
  { id: 13, name: "Sardor Jo'rayev", enter: "09:10", exit: "18:10", workedHours: 9 },
  { id: 14, name: "Gulbahor Toshpulatova", enter: "-", exit: "-", workedHours: 0 },
  { id: 15, name: "Rustam Norqobilov", enter: "08:55", exit: "17:55", workedHours: 9 },
  { id: 16, name: "Saida Rahmonova", enter: "-", exit: "-", workedHours: 0 },
  { id: 17, name: "Javlon Bekmurodov", enter: "09:00", exit: "18:00", workedHours: 9 },
  { id: 18, name: "Aziza Ergasheva", enter: "-", exit: "-", workedHours: 0 },
  { id: 19, name: "Bobur Ismatov", enter: "08:35", exit: "17:35", workedHours: 9 },
  { id: 20, name: "Malika Sobirova", enter: "-", exit: "-", workedHours: 0 }
];

// vaqtni daqiqaga aylantirish helper
const toMinutes = (time) => {
  if (time === "-" || !time) return null;
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

const App = () => {
  const [showList, setShowList] = useState(null); // 'present' | 'absent' | 'late'
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const employeesPerPage = 10;

  // categoriyalar
  const presentEmployees = employeesData.filter(e => e.enter !== "-" && toMinutes(e.enter) <= 540); // 09:00 gacha
  const lateEmployees = employeesData.filter(e => e.enter !== "-" && toMinutes(e.enter) > 540); // 09:00 dan keyin
  const absentEmployees = employeesData.filter(e => e.enter === "-");

  const displayEmployees =
    showList === "present"
      ? presentEmployees
      : showList === "absent"
      ? absentEmployees
      : showList === "late"
      ? lateEmployees
      : employeesData;

  const filteredEmployees = displayEmployees.filter(emp =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredEmployees.length / employeesPerPage);
  const indexOfLast = currentPage * employeesPerPage;
  const indexOfFirst = indexOfLast - employeesPerPage;
  const currentEmployees = filteredEmployees.slice(indexOfFirst, indexOfLast);

  const presentPercent = ((presentEmployees.length / employeesData.length) * 100).toFixed(1);
  const absentPercent = ((absentEmployees.length / employeesData.length) * 100).toFixed(1);
  const latePercent = ((lateEmployees.length / employeesData.length) * 100).toFixed(1);

  // Chart datas
  const presentChartData = {
    labels: ["Kelganlar", "Boshqalar"],
    datasets: [
      {
        data: [presentEmployees.length, employeesData.length - presentEmployees.length],
        backgroundColor: ["#28a745", "#ccc"]
      }
    ]
  };

  const absentChartData = {
    labels: ["Kelmaganlar", "Boshqalar"],
    datasets: [
      {
        data: [absentEmployees.length, employeesData.length - absentEmployees.length],
        backgroundColor: ["#dc3545", "#ccc"]
      }
    ]
  };

  const lateChartData = {
    labels: ["Kechikkanlar", "Boshqalar"],
    datasets: [
      {
        data: [lateEmployees.length, employeesData.length - lateEmployees.length],
        backgroundColor: ["#ffc107", "#ccc"]
      }
    ]
  };

  const tableTypeClass =
    showList === "present" ? "green" : showList === "absent" ? "red" : showList === "late" ? "yellow" : "";

  return (
    <div className="container">
      <h1 className="title">Hodimlar Statistikasi</h1>

      {/* Diagrammalar */}
      <div className="charts">
        <div className="chart">
          <Pie data={presentChartData} options={{ plugins: { legend: { display: false } } }} />
          <div className="chart-center">{presentPercent}%</div>
          <div className="chart-label" onClick={() => { setShowList("present"); setCurrentPage(1); }}>
            Kelganlar
          </div>
        </div>
        <div className="chart">
          <Pie data={absentChartData} options={{ plugins: { legend: { display: false } } }} />
          <div className="chart-center">{absentPercent}%</div>
          <div className="chart-label" onClick={() => { setShowList("absent"); setCurrentPage(1); }}>
            Kelmaganlar
          </div>
        </div>
        <div className="chart">
          <Pie data={lateChartData} options={{ plugins: { legend: { display: false } } }} />
          <div className="chart-center">{latePercent}%</div>
          <div className="chart-label" onClick={() => { setShowList("late"); setCurrentPage(1); }}>
            Kechikkanlar
          </div>
        </div>
      </div>

      {/* Qidiruv, jadval va pagination */}
      <div className={`table-container ${tableTypeClass}`}>
        {showList && <button className="back-btn" onClick={() => setShowList(null)}>Orqaga</button>}
        <input
          type="text"
          className="search"
          placeholder="Ism yoki familiya bo'yicha qidirish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Ism Familiya</th>
                <th>Kirgan</th>
                <th>Chiqqan</th>
                <th>Ish Vaqti (soat)</th>
                {showList === "late" && <th>Kechikkan (daq.)</th>}
              </tr>
            </thead>
            <tbody>
              {currentEmployees.map((emp, index) => (
                <tr key={emp.id}>
                  <td>{indexOfFirst + index + 1}</td>
                  <td>{emp.name}</td>
                  <td>{emp.enter}</td>
                  <td>{emp.exit}</td>
                  <td>{emp.workedHours}</td>
                  {showList === "late" && (
                    <td>{toMinutes(emp.enter) - 540}</td> // 540 = 9:00
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Oldingi
          </button>
          <span>
            Sahifa {currentPage} / {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Keyingi
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
