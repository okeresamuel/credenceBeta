const resetErrorBoundary = () => {
  window.location.reload();
};

export function Fallback({ error }) {
  console.log(error?.message)
  return (
    <div className="text-center w-[100%] space-y-3 absolute top-[50%] p-10 left-[50%] transform translate-y-[-50%] translate-x-[-50%]">
      <p className="text-2xl font-thin">We failed to connect to Credence!</p>
      <p className="text-center">Some possible reasons could be:</p>
      <li>
        Your internet connection could be slow or may have been disconected!
      </li>
      <li>Something went wrong on our end!</li>
      <button
        className="bg-blue-700 px-[20px] relative top-2 py-[5px] text-white active:bg-blue-800 rounded-sm"
        onClick={() => {
          resetErrorBoundary();
        }}
      >
        Reload
      </button>
    </div>
  );
}

export default Fallback;
