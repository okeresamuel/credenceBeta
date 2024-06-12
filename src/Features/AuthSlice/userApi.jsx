import { BaseApi } from "../../App/Api/api";

const extendedApi = BaseApi.injectEndpoints({
  endpoints: (builder) => ({
    //FETCHUSER PROPERTY API
    getUserProperty: builder.query({
      query: () => ({
        url: "/userproperties",
        method: "GET",
      }),
    }),

    //UPLOAD_DOCUMENTS API
    uploadDocument: builder.mutation({
      query: ({ propertyId, form }) => ({
        url: `/upload-document/${propertyId}`,
        method: "POST",
        body: form,
      }),
    }),

    //GET ALL BANKS
    getBanks: builder.query({
      query: () => ({
        url: "/bank/list",
        method: "GET",
      }),
    }),

    // CONFIRM BANK ACCOUNT NUMBER
    confirmBank: builder.mutation({
      query: (AccountNumber) => ({
        url: "/confirm-account",
        method: "POST",
        body: AccountNumber,
      }),
    }),

    // CREATE A BILL
    createBill: builder.mutation({
      query: (details) => ({
        url: "/createbill",
        method: "POST",
        body: details,
      }),
    }),

    // GET BILLs
    getBill: builder.query({
      query: () => ({
        url: "/getBills",
        method: "GET",
      }),
    }),

    // GET ALL PROPERTIES ON CREDENCE
    getAllProperties: builder.query({
      query: () => ({
        url: `/properties`,
        method: "GET",
      }),
    }),

    // Amin section

    //GET ALL PROPERTY OWNERS
    getPropertyOwners: builder.query({
      query: () => ({
        url: `/admin/propertyowners`,
        method: "GET",
      }),
      providesTags: ["Property"],
    }),

    // Add BANK ACCOUNT NUMBER
    addAccount: builder.mutation({
      query: ({ bankDetails, propertyId }) => ({
        url: `/add-account/${propertyId}`,
        method: "POST",
        body: bankDetails,
      }),
      invalidatesTags: ["Property"],
    }),

    //GET ALL PROPERTY OWNERS
    getPropertyManagers: builder.query({
      query: () => ({
        url: `/admin/propertymanagers`,
        method: "GET",
      }),
    }),

    //GET ALL EXCOS
    getExcos: builder.query({
      query: () => ({
        url: `/admin/excos`,
        method: "GET",
      }),
    }),
  }),
});
export const {
  useUploadDocumentMutation,
  useGetUserPropertyQuery,
  useGetPropertyOwnersQuery,
  useGetAllPropertiesQuery,
  useGetBanksQuery,
  useGetBillQuery,
  useAddAccountMutation,
  useGetExcosQuery,
  useConfirmBankMutation,
  useGetPropertyManagersQuery,
  useCreateBillMutation,
} = extendedApi;
