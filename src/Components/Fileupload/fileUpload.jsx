import credenceUploadFileIcon from "../../assets/svgs/svgIcons/credenceUploadFileIcon.svg";

function FileUpload({ handleChange, name }) {
  return (
    <>
      <div className="w-full bg-white h-40 border-dashed border-2 flex justify-center items-center border-[#ABABAF] rounded mb-3">
        <input
          className="hidden"
          type={"file"}
          alt="file upload"
          accept=".jpeg,.png,.pdf,.docx,.xlsx"
          name={name}
          id="upload"
          multiple
          onChange={handleChange}
        />
        {/* <form action="/upload" method="POST" enctype="multipart/form-data"> */}

        <div className="text-center space-y-3">
          <div className="space-y-2">
            <p>Upload proof of ownership for the said property</p>
            <p>.jpeg .png .pdf .docx .xlsx</p>
          </div>
          <label
            htmlFor="upload"
            className="flex justify-center items-center space-x-3 cursor-pointer"
          >
            <img
              className="inline object-cover"
              src={credenceUploadFileIcon}
              alt="upload Icon"
            />
            <p>Browse Files</p>
          </label>
        </div>
        <label htmlFor="upload" className="bg-black"></label>
      </div>
    </>
  );
}

export default FileUpload;
