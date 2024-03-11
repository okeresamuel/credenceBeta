# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh


function Register() {

  return (
   
  );
}
export default Register;




      {/* EstateName field */}
              <div className="pb-3 text-black">
                <Controller
                  control={control}
                  name="propertyName"
                  rules={{
                    required: {
                      value: true,
                      message: "Property name is missing",
                    },
                  }}
                  defaultValue=""
                  render={({ field: { onChange, onBlur, ref } }) => (
                    <input
                      ref={propertyNameRef}
                      onChange={onChange}
                      onBlur={onBlur}
                      className={`${
                        errors.propertyName?.message
                          ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                          : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                      }`}
                      placeholder={`Type your ${propertyType} name`}
                    />
                  )}
                />
                <p className="text-[red]">{errors?.propertyName?.message}</p>
              </div>