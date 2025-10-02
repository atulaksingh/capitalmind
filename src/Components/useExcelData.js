
import { useState, useEffect } from "react";
import * as XLSX from "xlsx";

const useExcelData = () => {
  const [navData, setNavData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadExcelData = async () => {
      try {
        const response = await fetch("/navdata.xlsx");
        const arrayBuffer = await response.arrayBuffer();

        const workbook = XLSX.read(arrayBuffer, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];

        const jsonData = XLSX.utils.sheet_to_json(worksheet, {
          header: ["NAV Date", "NAV (Rs)"], 
          range: 4, 
          defval: "" 
        });

        console.log(" Excel Raw Data:", jsonData.slice(0, 10));

        const processedData = jsonData
          .filter(
            (row) =>
              row["NAV Date"] &&
              row["NAV (Rs)"] &&
              !isNaN(parseFloat(row["NAV (Rs)"]))
          )
          .map((row) => ({
            date: row["NAV Date"],
            nav: parseFloat(row["NAV (Rs)"]),
          }))
          .reverse();

        console.log(" Processed Data:", processedData.slice(0, 10));
        setNavData(processedData);
        setLoading(false);
      } catch (err) {
        console.error(" Error loading Excel:", err);
        setError("Error loading navdata.xlsx");
        setLoading(false);
      }
    };

    loadExcelData();
  }, []);

  return { navData, loading, error };
};

export default useExcelData;
