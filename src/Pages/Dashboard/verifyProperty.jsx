import { useEffect, useState } from "react";
import FileUpload from "../../Components/Fileupload/fileUpload";
import {
  useUploadDocumentMutation,
  useGetUserPropertyQuery,
} from "../../Features/AuthSlice/userApi";
import Button from "../../Components/Button/button";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

function VerifyProperty() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const fileTypes = [
    "application/pdf",
    "image/png",
    "image/jpeg",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ];
  const [InvalidFile, setInvalidFileMsg] = useState("");
  const [pdfcount, setPdfCount] = useState(0);
  const [doccount, setDocCount] = useState(0);
  const [xlsxcount, setXlxsCount] = useState(0);

  const [displayImage, setdisplayImage] = useState([]);
  const [images, setImages] = useState();
  const [propertyType, setPropertyType] = useState();
  const propertyInfo = propertyType?.split("|");
  const propertyID = propertyInfo && propertyInfo[1];

  const [upload, { isLoading, data: uploadResult, isError, isSuccess }] =
    useUploadDocumentMutation();
  const { data: data, isLoading: loadingProperty } = useGetUserPropertyQuery();

  const cleanUp = () => {
    [...displayImage]?.forEach((file) => {
      file && URL.revokeObjectURL(file);
    });
  };

  // cleanUp in memory
  const setImage = (newImage) => {
    if (displayImage) {
      cleanUp();
    }
    setdisplayImage((prev) => [...prev, newImage]);
  };

  const handleChange = async (event) => {
    const files = event.target.files;
    files.length > 0 && setImages([]);
    files.length > 0 && setdisplayImage([]);
    files.length > 0 && setInvalidFileMsg("");
    files.length > 0 && setPdfCount(0);
    files.length > 0 && setDocCount(0);
    files.length > 0 && setXlxsCount(0);

    // check for invalid  file type
    for (const file of files) {
      if (!fileTypes.includes(file.type)) {
        setInvalidFileMsg(
          "Invalid file selection. Please upload a file with the formats below"
        );
      } else if (file.type === fileTypes[0]) {
        // count pdf files selected
        const pdfFilesCount = [...files].reduce((count, file) => {
          return file.type === fileTypes[0] ? count + 1 : count;
        }, 0);

        setPdfCount(pdfFilesCount);
      } else if (file.type === fileTypes[3]) {
        //count doc files selected
        const docFilesCount = [...files].reduce((count, file) => {
          return file.type === fileTypes[3] ? count + 1 : count;
        }, 0);

        setDocCount(docFilesCount);
      } else if (file.type === fileTypes[4]) {
        // count xlsx files selected
        const xlsxFilesCount = [...files].reduce((count, file) => {
          return file.type === fileTypes[4] ? count + 1 : count;
        }, 0);

        setXlxsCount(xlsxFilesCount);
      } else {
        setImage(URL.createObjectURL(file), file);
      }
    }

    files && setImages(files);
  };

  useEffect(() => {
    uploadResult?.message && toast.success(uploadResult?.message);
  }, [uploadResult]);

  // upload to backend if no invalid file error
  const uploadImage = () => {
    let form = new FormData();
    if (images?.length > 0) {
      for (let i = 0; i < images.length; i++) {
        form.append("document", images[i]);
      }
    }
    !InvalidFile && upload({ propertyId: propertyID, form });
  };

  return (
    <div className="space-y-3">
      <div className="bg-white p-3 rounded-lg">
        <span className="font-bold">Notice</span>:
        <div className="leading-7 space-y-3">
          <p>
            To ensure a smooth and efficient verification process, we kindly
            request that you upload the following documents in a clear and
            legible format:
          </p>
          <ul>
            <li>1) Deed of Assignment</li>
            <li>2) Certificate of Occupancy (CofO)</li>
            <li>3) Survey Document</li>
            <li>
              4) A Stamped Bank statement from last 6 months ( Should include
              your address and account number )
            </li>
            <li>5) Any Other Supporting Documents.</li>
          </ul>
        </div>
      </div>

      <div className="flex bg-white py-2 pb-0 rounded-md text-center overflow-auto mb-2 items-center gap-1">
        {InvalidFile && (
          <p className="text-center w-[100%] pb-2 text-[red]">{InvalidFile}</p>
        )}

        {!displayImage.length && !InvalidFile ? (
          <p className="w-[100%] pb-2 text-center">
            Selected images will appear here!
          </p>
        ) : (
          ""
        )}
        {displayImage?.map((blobUrl) => (
          <img
            className="rounded-lg object-cover mb-2 w-[300px] h-[200px]"
            key={blobUrl}
            src={blobUrl}
            alt=""
          />
        ))}
      </div>
      <div className="flex rounded-md p-2 bg-white overflow-auto justify-evenly mb-2 items-center gap-1">
        {<p>{`PDF ${pdfcount}`}</p>}
        {<p>{`DOC ${doccount}`}</p>}
        {<p>{`Xlsx ${xlsxcount}`}</p>}
      </div>

      <FileUpload handleChange={handleChange} name={"images"} />

      <div className={"mb-3"}>
        <p className="text-[red] mb-2">{errors.propertyType?.message}</p>
        <select
          id="small"
          name="propertyType"
          {...register("propertyType", {
            required: {
              value: true,
              message: "Property type is missing",
            },
            onChange: (event) => {
              setPropertyType(event.target.value);
            },
          })}
          className={`${
            errors.propertyType?.message
              ? "border-[red] block w-full px-3 py-2 text-sm  border text-black rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
              : "border-gray-300 block w-full px-3 py-2 text-sm text-black border rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
          }`}
        >
          <option value={""}>Property Type</option>
          {data?.data?.properties?.map((property) => {
            return (
              <option
                key={property._id}
                value={`${property.propertyType}|${property._id}`}
              >
                {property.propertyType}
              </option>
            );
          })}
        </select>
      </div>

      <div className="w-[100%] text-center">
        {isLoading ? (
          <div className="bg-black p-3 rounded-md">
            <p className="loading_Animation_signUp_page  text-center text-base font-bold m-0 text-[white]">
              Uploading...
            </p>
          </div>
        ) : (
          <Button
            text={"Upload"}
            onClick={handleSubmit(uploadImage)}
            className={
              "text-base bg-[black] m-0 sm:block w-[100%] text-white p-3 rounded-md"
            }
          />
        )}
      </div>
    </div>
  );
}

export default VerifyProperty;
