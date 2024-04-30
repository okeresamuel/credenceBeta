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
        url: "/banks",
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

    //GET ALL PROPERTY OWNERS
    getPropertyOwners: builder.query({
      query: () => ({
        url: `/admin/propertyowners`,
        method: "GET",
      }),
    }),
  }),
});
export const {
  useUploadDocumentMutation,
  useGetUserPropertyQuery,
  useGetPropertyOwnersQuery,
  useGetBanksQuery,
  useConfirmBankMutation,
} = extendedApi;
