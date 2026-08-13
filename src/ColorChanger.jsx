import { useState } from "react";

function ColorChange() {
  const [color, setColor] = useState("#6366f1");

  const colors = [
    "#6366f1",
    "#ec4899",
    "#14b8a6",
    "#f97316",
    "#22c55e",
    "#8b5cf6",
  ];

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 transition-all duration-700"
      style={{
        background: `linear-gradient(135deg, ${color}, #111827)`,
      }}
    >
      <div className="w-full max-w-md rounded-3xl p-8
                      bg-white/15 backdrop-blur-xl
                      border border-white/30 shadow-2xl text-white">

        <div className="text-center mb-8">
          <div className="text-5xl mb-3">select colour</div>

          <h1 className="text-3xl font-bold">
            Color <span className="text-yellow-300">Studio</span>
          </h1>

          <p className="text-white/70 mt-2">
            Change the background with your creativity
          </p>
        </div>

        {/* Color Picker */}
        <div className="bg-black/20 rounded-2xl p-5 mb-6">
          <label className="block font-semibold mb-3">
            Choose Your Color
          </label>

          <div className="flex items-center gap-4">
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-16 h-16 cursor-pointer rounded-xl"
            />

            <div>
              <p className="text-sm text-white/60">
                Selected Color
              </p>

              <p className="text-xl font-mono font-bold uppercase">
                {color}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Colors */}
        <p className="font-semibold mb-3">
          Quick Colors
        </p>

        <div className="flex flex-wrap gap-4 mb-7">
          {colors.map((item) => (
            <button
              key={item}
              onClick={() => setColor(item)}
              style={{ backgroundColor: item }}
              className="w-11 h-11 rounded-full
                         border-2 border-white
                         hover:scale-125
                         transition-transform duration-200
                         shadow-lg"
            />
          ))}
        </div>

        {/* Preview */}
        <div
          className="rounded-2xl p-5 mb-6 text-center
                     border border-white/20"
          style={{ backgroundColor: color }}
        >
          <p className="font-bold text-lg">
            Live Preview 
          </p>

          <p className="text-sm opacity-80">
            Background color changed!
          </p>
        </div>

        {/* Reset */}
        <button
          onClick={() => setColor("#6366f1")}
          className="w-full py-3 rounded-xl
                     bg-white text-gray-900
                     font-bold
                     hover:bg-gray-200
                     active:scale-95
                     transition-all"
        >
          ↺ Reset Color
        </button>
      </div>
    </div>
  );
}

export default ColorChange;