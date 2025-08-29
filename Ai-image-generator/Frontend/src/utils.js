import { toast } from "react-toastify";

export const handleSuccess = (msg) => {

    console.log("sucess")
  toast.success(msg, {
    position: "top-right",
    autoClose: 3000, 
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    theme: "colored",
  });
};

export const handleError = (msg) => {
    console.log("error")

  toast.error(msg, { 
    position: "top-right",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    theme: "colored",
  });
};
