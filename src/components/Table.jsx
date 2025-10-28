import React from "react";

import bitcoinImg from "../assets/images/table/bitcoin.svg";
import cryptoOneImg from "../assets/images/table/cryptoone.svg";
import cryptoTwoImg from "../assets/images/table/cryptotwo.svg";
import cryptoThreeImg from "../assets/images/table/cryptothree.svg";
import UntitledImg from "../assets/images/table/Untitled.svg";

const Table = () => {
  return (
    <div >
      <div id="exchange" className="w-11/12 mx-auto my-6 rounded-md shadow-xl bg-linear-to-r from-purple-900 via-purple-800 to-purple-950 ">
        <h1 className=" w-10/12 mx-auto text-3xl font-bold my-3">Market Trend Live Stream</h1>

        <div className=" w-10/12 mx-auto  rounded-2xl border border-gray-500 overflow-hidden ">
          <table className=" min-w-full   ">
            <thead className="h-16 bg-base-100/60 ">
              <tr className="pl-3">
                <th className="pl-6">#</th>
                <th>Name</th>
                <th>PRICE</th>
                <th>CHANGE 24H</th>
                <th>MARKET CAP</th>
                <th className="pr-6">ACTION</th>
              </tr>
            </thead>

            <tbody>
              <tr className="text-center border-b h-20  ">
                <td>1</td>
                <td>
                  <img src={bitcoinImg} alt="" className="ml-[30%]" />
                </td>
                <td>$16,458.23</td>
                <td>3.96%</td>
                <td>$16,828.25</td>
                <td>Buy</td>
              </tr>
              <tr className="text-center border-b h-20  ">
                <td>2</td>
                <td>
                  <img src={cryptoOneImg} alt="" className="ml-[30%]" />
                </td>
                <td>$16,458.23</td>
                <td>3.96%</td>
                <td>$16,828.25</td>
                <td>Buy</td>
              </tr>
              <tr className="text-center border-b h-20 ">
                <td>2</td>
                <td>
                  <img src={cryptoTwoImg} alt="" className="ml-[30%]" />
                </td>
                <td>$16,458.23</td>
                <td>3.96%</td>
                <td>$16,828.25</td>
                <td>Buy</td>
              </tr>
              <tr className="text-center  h-20  ">
                <td>2</td>
                <td >
                  <img src={cryptoThreeImg} alt=""  className="ml-[30%]"/>
                </td>
                <td>$16,458.23</td>
                <td>3.96%</td>
                <td>$16,828.25</td>
                <td>Buy</td>
              </tr>




            </tbody>

            <tfoot>
              <tr></tr>
            </tfoot>

          </table>

        </div>
        <img src={UntitledImg} alt="" />
        
      </div>
    </div>
  );
};

export default Table;
