import { useForm } from "react-hook-form";

function SearchBar({ onSearch, isLoading }) {
  const { register, handleSubmit, reset } = useForm();

  const onFormSubmit = (cityObj) => {
    if (cityObj.city.trim() !== "") {
      onSearch(cityObj.city);
      reset();
    }
  };

  return (
    <form className="search-box" onSubmit={handleSubmit(onFormSubmit)}>
      <span className="search-icon">🔍</span>

      <input
        type="text"
        {...register("city")}
        placeholder="Search for a city..."
      />

      <button disabled={isLoading}>
        {isLoading ? "Loading..." : "Search"}
      </button>
    </form>
  );
}

export default SearchBar;