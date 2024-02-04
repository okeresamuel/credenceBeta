import { Loader } from "@googlemaps/js-api-loader";
const loader = new Loader({
  apiKey: import.meta.env.VITE_GOOGLE_SEARCH_AUTOCOMPLETE_APIKEY,
  version: "weekly",
  libraries: ["places"],
});
const usegoogleLoader = () => {
  return loader;
};

export default usegoogleLoader;
