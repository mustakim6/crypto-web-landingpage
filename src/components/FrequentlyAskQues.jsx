import FaqBox from "../sharedComponents/FaqBox";
import faqImg from "../assets/images/faq/faq.svg";
const FrequentlyAskQues = () => {
  return (
    <div id="faq" className="my-6">

      <div className=" w-[90%] md:max-w-[700px] space-y-3 mx-auto text-center">
        <h1 className="text-3xl md:text-5xl font-bold ">Frequently Asked Questions</h1>
        <p className="text-gray-50 font-semibold">
          Have questions about trading, security, or how our platform works?
          Find clear answers to the most common inquiries to get started with
          confidence.
        </p>

      </div>

      <div className="flex justify-between flex-col gap-3 md:flex-row my-6">
        {/* frequently ask ques component call with props */}
        <div className=" w-[90%] md:max-w-[50%]">
          <FaqBox
            faqQues={"1. What is Crytocurrency?"}
            faqAns={
              "Cryptocurrency is a digital or virtual currency secured by cryptography, making it nearly impossible to counterfeit or double-spend. It operates on decentralized networks called blockchains, allowing peer-to-peer transactions without intermediaries."
            }
          ></FaqBox>
          <FaqBox
            faqQues={"2. Can cryptocurrency be converted to cash? "}
            faqAns={
              " Yes, cryptocurrencies can be converted to cash through exchanges, peer-to-peer platforms, or crypto ATMs. Many platforms allow you to sell your crypto and withdraw funds directly to your bank account."
            }
          ></FaqBox>
          <FaqBox
            faqQues={"3. How long should you hold cryptocurrency?"}
            faqAns={
              " The holding period depends on your investment goals. Some traders prefer short-term trading to capitalize on price volatility, while others hold long-term, believing in the asset's future value growth. Always assess your risk tolerance before deciding. "
            }
          ></FaqBox>
        </div>

        <div className="">
          <img src={faqImg} className=" h-full w-full object-fill " alt="" />
        </div>
      </div>
    </div>
  );
};

export default FrequentlyAskQues;
