"use client";

export default function AuthButtons() { 
  return ( 
    <div className="fixed bottom-0 w-full bg-white/80 backdrop-blur-sm p-4 border-t border-gray-100 flex gap-4 md:justify-center z-[100]"> 
      <button className="flex-1 max-w-[200px] bg-[#9E0000] text-white py-3 font-bold rounded-[10px] hover:bg-[#800000] active:scale-95 transition-all shadow-md"> 
        Sign up 
      </button> 
      <button className="flex-1 max-w-[200px] border-2 border-[#9E0000] text-[#9E0000] py-3 font-bold rounded-[10px] hover:bg-[#9E0000]/5 active:scale-95 transition-all"> 
        Log in 
      </button> 
    </div> 
  ); 
}
