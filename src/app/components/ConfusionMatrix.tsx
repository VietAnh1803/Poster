import React from 'react';

export default function ConfusionMatrix() {
  const matrix = [
    [145, 8, 2],
    [5, 132, 7],
    [3, 6, 142]
  ];

  const labels = ['Low', 'Medium', 'High'];
  const total = matrix.flat().reduce((a, b) => a + b, 0);

  return (
    <div className="flex flex-col items-center">
      <div className="grid grid-cols-4 gap-1 text-xs">
        {/* Empty top-left cell */}
        <div></div>
        {/* Predicted labels */}
        {labels.map((label) => (
          <div key={`pred-${label}`} className="text-center font-medium text-gray-600 pb-1">
            {label}
          </div>
        ))}

        {/* Rows with actual labels */}
        {labels.map((actualLabel, i) => (
          <React.Fragment key={`row-${i}`}>
            <div className="flex items-center justify-end pr-2 font-medium text-gray-600">
              {actualLabel}
            </div>
            {matrix[i].map((value, j) => {
              const isCorrect = i === j;
              const intensity = value / total;
              return (
                <div
                  key={`${i}-${j}`}
                  className={`aspect-square flex items-center justify-center rounded font-medium ${
                    isCorrect
                      ? 'bg-[#00A6B2] text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                  style={{
                    opacity: isCorrect ? 0.6 + intensity * 0.4 : 0.4 + intensity * 0.6
                  }}
                >
                  {value}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-4 text-xs">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-[#00A6B2] rounded"></div>
          <span className="text-gray-600">Correct</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-gray-300 rounded"></div>
          <span className="text-gray-600">Incorrect</span>
        </div>
      </div>
    </div>
  );
}
