import icon2 from "../assets/icon2.svg";
import brands from "../assets/brands.svg";
import twitter from "../assets/twitter.svg";
import facebook from "../assets/facebook.svg";



const Footer = () => {
    return (
        <footer className="grid grid-rows-1 bg-[#BCDEFF] text-[#22262A] text-center p-4 pt-20">
            <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-40 mx-auto max-w-4/5 w-full text-left mb-20">
                <div className="max-w-56">
                    <div className="flex items-center">
                        <img src={icon2} alt="logo" className="mr-2" />
                        <h1 className="text-18px font-bold ">E-Comm</h1>
                    </div>
                    <p className="text-xs  mt-2">Lorem Ipsum is simply dummy text of the
                        printing and typesetting industry. Lorem Ipsum has been the industry's
                        standard dummy text ever.Since the 1500s, when an unknown printer.</p>
                </div>
                <div className="max-w-56">
                    <h1 className="text-18px font-medium">Follow us</h1>
                    <p className="text-xs  mt-2 ">Since the 1500s, when an unknown printer took a galley of type and scrambled.</p>
                    <div className="flex mt-4 gap-6">
                        <img src={facebook} alt="logo" className="mr-2" />
                        <img src={twitter} alt="logo" className="mr-2" />
                    </div>

                </div>
                <div className="max-w-36 mb-5">
                    <h1 className="text-18px font-medium">Contact Us</h1>
                    <p className="text-xs  mt-2">E-Comm , 4578 Marmora Road, Glasgow D04 89GR</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-40 mx-auto max-w-4/5 w-full  text-left">
                <div className="">
                    <h1 className="text-[18px] font-normal mb-7">Information</h1>
                    <span className="text-sm font-normal">About us</span>
                    <span className="text-sm block">Information</span>
                    <span className="text-sm block">Privect policy</span>
                    <span className="text-sm block">terms And Condition</span>
                </div>
                <div className="max-w-6xl">
                    <h1 className="text-[18px] font-normal mb-7">Service</h1>
                    <span className="text-sm font-normal">About us</span>
                    <span className="text-sm block">Information</span>
                    <span className="text-sm block">Privect policy</span>
                    <span className="text-sm block">terms And Condition</span>
                </div>
                <div className="max-w-6xl">
                    <h1 className="text-[18px] font-normal mb-7">My Account</h1>
                    <span className="text-sm font-normal">About us</span>
                    <span className="text-sm block">Information</span>
                    <span className="text-sm block">Privect policy</span>
                    <span className="text-sm block">terms And Condition</span>
                </div>
                <div className="max-w-6xl">
                    <h1 className="text-[18px] font-medium mb-7">Our offers</h1>
                    <span className="text-sm font-normal">About us</span>
                    <span className="text-sm block">Information</span>
                    <span className="text-sm block">Privect policy</span>
                    <span className="text-sm block">terms And Condition</span>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-40 mx-auto max-w-4/5 w-full  text-left  border-t-2 border-[#fafafb] mt-30 mb-10 pt-5">
                <p className="text-xs text-start mt-6 mb-4">© 2018 Ecommerce theme by www.bisenbaev.com</p>
                <div className="flex justify-end space-x-2">
                    <img src={brands} alt="logo" className="mr-2" />
                </div>
            </div>
        </footer>
    );
};

export default Footer;