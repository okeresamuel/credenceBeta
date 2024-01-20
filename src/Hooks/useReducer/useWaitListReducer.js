export const INITIAL_WAITLIST_INPUT_STATE = {
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  identity: {
    Manager: "",
    Tenant: "",
    PropertyOwner: "",
  },
};

export const WAITLIST_INPUT_Reducer = (state, action) => {
  switch (action.type) {
    case "FIRSTNAME":
      return {
        ...state,
        firstName: action.payload,
      };
    case "LASTNAME":
      return {
        ...state,
        lastName: action.payload,
      };
    case "EMAIL":
      return {
        ...state,
        email: action.payload,
      };
    case "PHONENUMBER":
      return {
        ...state,
        phoneNumber: action.payload,
      };
    case "IDENTITY":
      return {
        ...state,
        identity: {
          ...state.identity,
          [action.payload.value]: action.payload.checked
            ? action.payload.value
            : "",
        },
      };
    default:
      return state;
  }
};
