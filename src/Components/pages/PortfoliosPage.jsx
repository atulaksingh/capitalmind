import React, { useState, useEffect } from "react";
import { Download } from "lucide-react";
import useExcelData from "../useExcelData";

const PortfoliosPage = () => {
  const { navData, loading, error } = useExcelData();

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  function normalizeDate(dateStr) {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    if (isNaN(d)) return "";
    return d.toISOString().split("T")[0]; 
  }

  const normalizedNavData = navData.map((d) => ({
    ...d,
    date: normalizeDate(d.date),
  }));

  useEffect(() => {
    if (normalizedNavData.length > 0) {
      setFromDate(normalizeDate(normalizedNavData[0].date));
      setToDate(
        normalizeDate(normalizedNavData[normalizedNavData.length - 1].date)
      );
    }
  }, [navData]);

  if (loading) return <p>Loading Excel data...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!normalizedNavData.length) return <p>No NAV data found in Excel</p>;

  const filteredData = normalizedNavData.filter((d) => {
    const date = normalizeDate(d.date);
    return (!fromDate || date >= fromDate) && (!toDate || date <= toDate);
  });

  if (!filteredData.length) {
    return <p>No data available in selected date range</p>;
  }

  const startNav = filteredData[0].nav;
  const chartData = filteredData.map((item) => ({
    date: item.date,
    portfolio: (item.nav / startNav) * 100,
    benchmark: (item.nav / startNav) * 100 * 0.9,
  }));

  const drawdownData = chartData.map((item, idx) => {
    let maxSoFar = 100;
    for (let i = 0; i <= idx; i++) {
      maxSoFar = Math.max(maxSoFar, chartData[i].portfolio);
    }
    return {
      date: item.date,
      drawdown: item.portfolio - maxSoFar,
    };
  });

  const maxValue = Math.max(
    ...chartData.map((d) => Math.max(d.portfolio, d.benchmark))
  );
  const minValue = Math.min(
    ...chartData.map((d) => Math.min(d.portfolio, d.benchmark))
  );
  const maxDrawdown = Math.min(...drawdownData.map((d) => d.drawdown));

  const width = 1100;
  const height = 500;
  const padding = { top: 20, right: 20, bottom: 80, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const mainChartHeight = chartHeight * 0.7;
  const drawdownHeight = chartHeight * 0.3;

  const xScale = (index) =>
    padding.left + (index / (chartData.length - 1)) * chartWidth;
  const yScaleMain = (value) =>
    padding.top +
    ((maxValue - value) / (maxValue - minValue)) * mainChartHeight;
  const yScaleDrawdown = (value) =>
    padding.top +
    mainChartHeight +
    ((0 - value) / (0 - maxDrawdown)) * drawdownHeight;

  const portfolioPath = chartData
    .map(
      (d, i) => `${i === 0 ? "M" : "L"} ${xScale(i)} ${yScaleMain(d.portfolio)}`
    )
    .join(" ");
  const benchmarkPath = chartData
    .map(
      (d, i) => `${i === 0 ? "M" : "L"} ${xScale(i)} ${yScaleMain(d.benchmark)}`
    )
    .join(" ");
  const drawdownPath = drawdownData
    .map(
      (d, i) =>
        `${i === 0 ? "M" : "L"} ${xScale(i)} ${yScaleDrawdown(d.drawdown)}`
    )
    .join(" ");
  const drawdownAreaPath = `
    M ${xScale(0)} ${yScaleDrawdown(0)}
    ${drawdownData
      .map((d, i) => `L ${xScale(i)} ${yScaleDrawdown(d.drawdown)}`)
      .join(" ")}
    L ${xScale(drawdownData.length - 1)} ${yScaleDrawdown(0)}
    Z
  `;

  const trailingReturns = [
    {
      name: "Focussed",
      ytd: "-1.7%",
      "1d": "0.1%",
      "1w": "2.9%",
      "1m": "7.6%",
      "3m": "2.2%",
      "6m": "10.1%",
      "1y": "43.5%",
      "3y": "23.9%",
      si: "22.5%",
      dd: "-2.8%",
      maxdd: "-40.3%",
    },
    {
      name: "NIFTY50",
      ytd: "3.1%",
      "1d": "0.1%",
      "1w": "1.1%",
      "1m": "1.4%",
      "3m": "4.4%",
      "6m": "16.2%",
      "1y": "26.2%",
      "3y": "16.0%",
      si: "14.5%",
      dd: "-1.5%",
      maxdd: "-38.4%",
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-sm mb-6">
        <div className="px-6 py-4 border-b flex items-center justify-between">
          <h2 className="text-lg font-semibold">Trailing Returns</h2>
          <Download className="w-5 h-5 text-teal-500 cursor-pointer" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {[
                  "NAME",
                  "YTD",
                  "1D",
                  "1W",
                  "1M",
                  "3M",
                  "6M",
                  "1Y",
                  "3Y",
                  "SI",
                  "DD",
                  "MAXDD",
                ].map((col) => (
                  <th
                    key={col}
                    className="px-6 py-3 text-xs font-medium text-gray-500 uppercase text-right first:text-left"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {trailingReturns.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {row.name}
                  </td>
                  {Object.keys(row)
                    .filter((k) => k !== "name")
                    .map((k) => (
                      <td
                        key={k}
                        className={`px-6 py-4 text-sm text-right ${
                          k === "maxdd"
                            ? "text-red-600"
                            : parseFloat(row[k]) >= 0
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {row[k]}
                      </td>
                    ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-3 bg-gray-50 text-xs text-gray-500">
          Note: Returns above 1 year are annualised.
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm">
        <div className="px-6 py-4 border-b">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Equity curve</h2>
              <p className="text-sm text-gray-500">
                Live since 2019-01-01 •{" "}
                <button
                  onClick={() => {
                    if (normalizedNavData.length > 0) {
                      setFromDate(normalizeDate(normalizedNavData[0].date));
                      setToDate(
                        normalizeDate(
                          normalizedNavData[normalizedNavData.length - 1].date
                        )
                      );
                    }
                  }}
                  className="text-teal-500"
                >
                  Reset
                </button>
              </p>
            </div>
            <div className="flex space-x-4">
              <div>
                <label className="text-xs text-gray-500">From date</label>
                <input
                  type="date"
                  value={fromDate}
                  max={toDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="block mt-1 px-3 py-1 border rounded text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500">To date</label>
                <input
                  type="date"
                  value={toDate}
                  min={fromDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="block mt-1 px-3 py-1 border rounded text-sm"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="p-6">
          <svg width={width} height={height} className="w-full">
            <path
              d={portfolioPath}
              fill="none"
              stroke="#22c55e"
              strokeWidth="2"
            />
            <path
              d={benchmarkPath}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
            />
            <path d={drawdownAreaPath} fill="rgba(239, 68, 68, 0.2)" />
            <path
              d={drawdownPath}
              fill="none"
              stroke="#ef4444"
              strokeWidth="1.5"
            />
          </svg>
          <div className="flex justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-0.5 bg-green-500"></div>
              <span className="text-sm text-gray-600">Focussed</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-0.5 bg-blue-500"></div>
              <span className="text-sm text-gray-600">NIFTY50</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-0.5 bg-red-400"></div>
              <span className="text-sm text-gray-600">Drawdown</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfoliosPage;
