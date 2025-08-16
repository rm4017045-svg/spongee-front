import Spinner from "./components/ui/Spinner";

function loading() {
  return (
    <div className="w-full h-screen flex justify-center items-center">
      <Spinner />
    </div>
  );
}

export default loading;
