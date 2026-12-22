import { changed, budget, diff } from "./data";

function App() {
  return (
    <div className="mx-auto w-full h-full bg-white">
      <div className="mx-auto">
        <table className="w-full">
          <thead className="bg-gray-500">
            <tr className="text-left">
              <th className="px-4 py-2">시간</th>
              <th className="px-4 py-2">계획</th>
              <th className="px-4 py-2">계획 비용</th>
              <th>실제</th>
              <th className="px-4 py-2">실제 비용</th>
              <th className="px-4 py-2">비고</th>
            </tr>
          </thead>
          <tbody>
            {changed.map((item) => (
              <tr key={item.id} className="text-left">
                <td className="px-4 py-2">{item.slot}</td>
                <td className="px-4 py-2">{item.planned || "-"}</td>
                <td>{item.plannedCost || "-"}</td>
                <td>{item.actual}</td>
                <td>{item.actualCost}</td>
                <td>{item.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-gray-500 mt-10">
        <p className="highlight text-2xl">총 예산: {budget.planned}</p>
        <p className="highlight text-2xl">총 실제: {budget.actual}</p>
        <p className="highlight text-2xl">총 차액: {diff}</p>
      </div>
    </div>
  );
}

export default App;
