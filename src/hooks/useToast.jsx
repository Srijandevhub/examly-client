import { Flip, toast } from "react-toastify";

const useToast = () => {
    const makeToast = (status = 500, message = "Something went wrong", t = 3000, progress = false, redirect = false, redirecturl, navigate, cb = null) => {
        if (status === 200) {
            toast.success(message, {
                position: 'top-right',
                pauseOnHover: false,
                pauseOnFocusLoss: false,
                progress: false,
                hideProgressBar: !progress,
                transition: Flip,
                autoClose: t,
                onClose: () => {
                    if (typeof cb === 'function') {
                        cb();
                    }
                    if (redirect) {
                        navigate(redirecturl);
                    }
                }
            })
        } else if (status === 400) {
            toast.warning(message, {
                position: 'top-right',
                pauseOnHover: false,
                pauseOnFocusLoss: false,
                progress: false,
                hideProgressBar: !progress,
                transition: Flip
            })
        } else {
            toast.error(message, {
                position: 'top-right',
                pauseOnHover: false,
                pauseOnFocusLoss: false,
                progress: false,
                hideProgressBar: !progress,
                transition: Flip
            })
        }
    }
    return makeToast;
}

export default useToast