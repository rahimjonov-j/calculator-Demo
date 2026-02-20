import React, { useState } from "react";

export default function App() {
  const [value, setValue] = useState("");

  return (
    <div className="w-full h-full   bg-linear-to-br from-slate-200 via-slate-300 to-slate-400 to-black flex flex-col justify-center items-center mx-auto">
      <div
        className="w-70 mx-auto bg-white/20 backdrop-blur-xl
            shadow-xl border border-white/30 rounded-[10px] justify-center mt-31"
      >
        <form
          action=""
          className="flex flex-col justify-center items-center pb-7 "
        >
          {/* input display */}
          <div className=" flex justify-center mt-10 border-white bg-gray-950/20 rounded-sm w-60 h-15 ">
            <input
              readOnly
              value={value}
              type="text"
              className="  w-60 text-right flex-1 text-2xl pr-3 pt-2 text-white font-bold"
            />
          </div>
          {/* Numbers and others */}
          <div className="flex gap-3">
            <input
              className="w-12  font-bold cursor-pointer hover:bg-red-500/70 rounded-md p-2 px-2 bg-red-400/70 mt-3 text-white"
              type="button"
              value="AC"
              onClick={(evt) => setValue("")}
            />
            <input
              className="w-12  font-bold cursor-pointer hover:bg-red-500/70 rounded-md p-2 px-2 bg-red-400/70 mt-3 text-white"
              type="button"
              value="DEL"
              onClick={(evt) => setValue(value.slice(0, -1))}
            />
            <input
              className="w-12  font-bold cursor-pointer hover:bg-blue-500/60 rounded-md p-2 px-2 bg-blue-400/60 mt-3 text-white"
              type="button"
              value="."
              onClick={(evt) => setValue(value + evt.target.value)}
            />
            <input
              className="w-12  font-bold cursor-pointer hover:bg-orange-500/60 rounded-md p-2 px-2 bg-orange-400/60 mt-3 text-white"
              type="button"
              value="/"
              onClick={(evt) => setValue(value + evt.target.value)}
            />
          </div>
          <div className="flex gap-3">
            <input
              onClick={(evt) => setValue(value + evt.target.value)}
              className="w-12 font-bold cursor-pointer hover:bg-blue-500/60 rounded-2xl p-2  bg-blue-400/60 mt-3 text-white"
              type="button"
              value="7"
            />
            <input
              onClick={(evt) => setValue(value + evt.target.value)}
              className="w-12 font-bold cursor-pointer hover:bg-blue-500/60 rounded-2xl p-2  bg-blue-400/60 mt-3 text-white"
              type="button"
              value="8"
            />
            <input
              onClick={(evt) => setValue(value + evt.target.value)}
              className="w-12 font-bold cursor-pointer hover:bg-blue-500/60 rounded-2xl p-2  bg-blue-400/60  mt-3 text-white"
              type="button"
              value="9"
            />
            <input
              className="w-12 font-bold cursor-pointer hover:bg-orange-500/60 rounded-md p-2  bg-orange-400/60 mt-3 text-white"
              type="button"
              value="*"
              onClick={(evt) => setValue(value + evt.target.value)}
            />
          </div>
          <div className="flex gap-3">
            <input
              onClick={(evt) => setValue(value + evt.target.value)}
              className="w-12 font-bold cursor-pointer hover:bg-blue-500/60 rounded-2xl p-2 bg-blue-400/60 mt-3 text-white"
              type="button"
              value="4"
            />
            <input
              onClick={(evt) => setValue(value + evt.target.value)}
              className="w-12 font-bold cursor-pointer hover:bg-blue-500/60 rounded-2xl p-2 bg-blue-400/60 mt-3 text-white"
              type="button"
              value="5"
            />
            <input
              onClick={(evt) => setValue(value + evt.target.value)}
              className="w-12 font-bold cursor-pointer hover:bg-blue-500/60 rounded-2xl p-2 bg-blue-400/60 mt-3 text-white"
              type="button"
              value="6"
            />
            <input
              className="w-12 font-bold cursor-pointer hover:bg-orange-500/60 rounded-md p-2 bg-orange-400/60 mt-3 text-white"
              type="button"
              value="+"
              onClick={(evt) => setValue(value + evt.target.value)}
            />
          </div>
          <div className="flex gap-3">
            <input
              onClick={(evt) => setValue(value + evt.target.value)}
              className="w-12 font-bold cursor-pointer hover:bg-blue-500/60 rounded-2xl p-2  bg-blue-400/60 mt-3 text-white"
              type="button"
              value="1"
            />
            <input
              onClick={(evt) => setValue(value + evt.target.value)}
              className="w-12 font-bold cursor-pointer hover:bg-blue-500/60 rounded-2xl p-2  bg-blue-400/60 mt-3 text-white"
              type="button"
              value="2"
            />
            <input
              onClick={(evt) => setValue(value + evt.target.value)}
              className="w-12 font-bold cursor-pointer hover:bg-blue-500/60 rounded-2xl p-2  bg-blue-400/60 mt-3 text-white"
              type="button"
              value="3"
            />
            <input
              className="w-12 font-bold cursor-pointer hover:bg-orange-500/70 rounded-md p-2  bg-orange-400/60 mt-3 text-white"
              type="button"
              value="-"
              onClick={(evt) => setValue(value + evt.target.value)}
            />
          </div>
          <div className="flex gap-3">
            <input
              className="w-12 font-bold cursor-pointer hover:bg-blue-500/60 rounded-2xl p-2  bg-blue-400/60 mt-3 text-white"
              type="button"
              value="00"
              onClick={(evt) => setValue(value + evt.target.value)}
            />
            <input
              className="w-12 font-bold cursor-pointer hover:bg-blue-500/60 rounded-2xl p-2  bg-blue-400/60 mt-3 text-white"
              type="button"
              value="0"
              onClick={(evt) => setValue(value + evt.target.value)}
            />
            <input
              className="w-27 font-bolder text-[22px] cursor-pointer hover:bg-green-500/60 rounded-md p-2  bg-green-400/60 mt-3 text-white"
              type="button"
              value="="
              onClick={(evt) => setValue(eval(value))}
            />
          </div>
        </form>
      </div>
      <div className="mt-15">
        <h2 className="text-black/40">by Rahimjonov</h2>
      </div>
    </div>
  );
}
