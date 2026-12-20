import { useState } from "react";
import IconSuccess from "../assets/icon-success.svg";
import IconList from "../assets/icon-success.svg";
import illustrationSignUpDesktop from "../assets/illustration-sign-up-desktop.svg";
import  illustrationMobile from "../assets/illustration-sign-up-mobile.svg";
import illustrationTablet from "../assets/illustration-sign-up-tablet.svg"
export function FormSignUp() {
    const [isSubmittedData, setIsSubmittedData] = useState(false);
    const [email, setEmail] = useState("");
    const [errors, setErrors] = useState({});

    const handleSubmit = (event) => {
        event.preventDefault();

        const nextErrors = {};
        if (!email.trim()) {
            nextErrors.email = "This is Invalid";
        }

        setErrors(nextErrors);

        if (Object.keys(nextErrors).length === 0) {
            setIsSubmittedData(true);
        }
    };

    const handleDismiss = () => {
        setIsSubmittedData(false);
        setEmail("");
        setErrors({});
    };

    return (
        <div className="bg-[hsl(234,29%,20%)] min-h-screen p-6 flex items-center justify-center w-auto">
            <div className="mx-auto justify-center w-auto">
                {isSubmittedData ? (
                    <div className="space-y-4 p-6 bg-amber-50 rounded-3xl max-w-md">
                        <img
                            src={IconSuccess}
                            alt="Subscription confirmed"
                            className="w-10 h-10"
                        />
                        <h1 className="text-4xl font-bold font-mono text-[hsl(235,18%,26%)]">
                            Thanks for subscribing!
                        </h1>
                        <p className="text-gray-600 text-sm">
                            A confirmation email has been sent to <p className="font-bold text-xl">{email}</p>. Please open it and click the button inside to confirm your subscription.
                        </p>
                        <button
                            className="w-full bg-[hsl(235,18%,26%)] text-white font-bold py-3 rounded hover:bg-[hsl(4,100%,67%)] cursor-pointer"
                            type="button"
                            onClick={handleDismiss}
                        >
                            Dismiss message
                        </button>
                    </div>
                ) : (
                    <form
                        onSubmit={handleSubmit}
                        className=" rounded-md bg-white p-6 space-y-5 w-full   "
                        
                    >

                        <div className="space-y-2 lg:flex grid md:grid ">

                        <div className="space-y-2">

                    
                        <div className="space-y-2 w-full max-w-md  ">
                            <img
                                src={IconList}
                                alt="Newsletter icon" 
                                className="w-10 h-10"
                            />
                            <img src={ illustrationMobile } alt=" illustration SignUp Desktop " className=" lg:hidden  block  md:hidden"/>
                                <img src={ illustrationTablet } alt=" illustration SignUp Desktop " className=" hidden  lg:hidden  md:block  "/>
                            <h1 className="text-5xl  font-bold font-mono p-2 text-[hsl(235,18%,26%)] whitespace-break-spaces">
                                Stay updated!
                            </h1>
                            <p className="text-gray-600 text-xl p-2">
                                Join 60,000+ product managers receiving monthly updates on:
                            </p>
                            <p className="text-gray-600 text-sm p-2 flex gap-3">

                    <img src={IconList} alt=" icon list"  className="h-5 w-5"/>
                            Product discovery and building what matters

                            </p>
                            <p className="text-gray-600 text-sm p-2 flex gap-3">
                                <img src={IconList}alt=" icon list"  className="h-5 w-5" />
                                Measuring to ensure updates are a success
                            </p>
                            <p className="text-gray-600 text-sm p-2 flex gap-3">
                                <img src={IconList} alt=" icon list"  className="h-5 w-5" />
                                And much more!
                            </p>
                        </div>

                        <div className="space-y-2  gap-5">
                            

                    
                            <label
                                htmlFor="email"
                                className="block font-bold font-mono text-xl text-[hsl(235,18%,26%)]"
                            >
                                Email Address:
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                className="block w-full  lg:w-8/12 px-4  py-3 border border-gray-700 focus:outline-none focus:border-[hsl(4,100%,67%)] rounded"
                                placeholder="email@company.com"
                                onChange={(event) => setEmail(event.target.value)}
                            />
                            {errors.email && (
                                <p className="text-sm font-bold text-red-400">
                                    {errors.email}
                                </p>
                            )}
                    

                    
<button
                        className=" whitespace-nowrap bg-[hsl(235,18%,26%)] mx-auto text-white font-bold rounded  w-full  lg:w-8/12 py-3 px-2 hover:bg-[hsl(4,100%,67%)] cursor-pointer"
                                type="submit"
                            >
                                Subscribe to monthly newsletter
                            </button>
                        
                    
                        </div>
            </div>
            
        
                    <img src={illustrationSignUpDesktop } alt=" illustration SignUp Desktop " className=" lg:block hidden"/>
                    </div>
                
                    </form>
                )}
            </div>
        </div>
    );
}