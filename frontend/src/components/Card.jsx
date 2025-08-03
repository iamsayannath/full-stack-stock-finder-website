import React from 'react';

const Card = ({ name, symbol, listingDate, currentPrice, roce, roe, dividendYield, stockpe, highlow, marketcap }) => {
  return (

    <div className="flex items-center justify-center flex-wrap gap-10 w-full ">
      <div className="bg-indigo-500/5 border-2 border-black-500/20 text-sm text-gray-500 flex flex-col items-center w-80 rounded-lg hover:shadow-md shadow-black">
        <div className="flex items-center justify-between w-full px-4 py-2">
          <div className="flex items-center justify-between gap-3">
            <p className="text-lg text-gray-800">{name}</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-2 w-full p-4 pb-2 rounded-b-lg bg-white border-t border-gray-500/20">
          <div className="flex items-center w-full justify-between">
            <p>Symbol</p>
            <p>{symbol}</p>
          </div>
          <div className="flex items-center w-full justify-between">
            <p>Listing Date</p>
            <p>{listingDate}</p>
          </div>
          <div className="flex items-center w-full justify-between">
            <p>Market Cap</p>
            <p>{marketcap}</p>
          </div>
          <div className="flex items-center w-full justify-between">
            <p>Stock PE</p>
            <p>{stockpe}</p>
          </div>
          <div className="flex items-center w-full justify-between">
            <p>ROCE</p>
            <p>{roce}</p>
          </div>
          <div className="flex items-center w-full justify-between">
            <p>ROE</p>
            <p>{roe}</p>
          </div>
          <div className="flex items-center w-full justify-between">
            <p>High - Low</p>
            <p>{highlow}</p>
          </div>
          <div className="flex items-center w-full justify-between">
            <p>Divident Yield</p>
            <p>{dividendYield}</p>
          </div>
          <div className="w-full h-px bg-gray-300/60"></div>
          <div className="flex items-center w-full justify-between">
            <p>Amount</p>
            <div className="flex items-center gap-2">
              <p className='p-2 bg-green-700 text-white'>{currentPrice}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;