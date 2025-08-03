import React, { useContext, useState } from 'react';
import { MyContext } from '../context/MyContext.jsx';
import Card from '../components/Card.jsx';
import Spinner from '../components/Spinner.jsx';
import Navbar from '../components/Navbar.jsx';

const StockList = () => {

  const { stock, loading } = useContext(MyContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortType, setSortType] = useState('');

  // Handle search + sorting
  const filteredStocks = Array.isArray(stock?.data)
    ? stock.data
      .filter((s) => s?.Name?.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => {
        if (sortType === 'a-z') return a.Name.localeCompare(b.Name);
        if (sortType === 'z-a') return b.Name.localeCompare(a.Name);
        return 0;
      })
    : [];



  return (
    <div>
      <Navbar />
      {/* Search and Filter Controls */}
      <div className='flex flex-wrap gap-4 justify-center m-6'>
        <input
          type='text'
          placeholder='Search by name...'
          className='border p-2 rounded shadow-md'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className='border p-2 rounded shadow-md'
          value={sortType}
          onChange={(e) => setSortType(e.target.value)}
        >
          <option value=''>Sort By</option>
          <option value='a-z'>Name: A to Z</option>
          <option value='z-a'>Name: Z to A</option>
        </select>
      </div>

      {loading ? (
        <Spinner />
      ) : filteredStocks?.length > 0 ? (
        <div className='flex flex-wrap justify-around'>
          {filteredStocks.map((s, index) => (
            <div key={index} className='flex flex-wrap m-5 cursor-pointer'>
              <Card
                name={s.Name}
                symbol={s.Symbol}
                listingDate={s.ListingDate}
                marketcap={s.MarketCap}
                currentPrice={s.CurrentPrice}
                stockpe={s.StockPE}
                dividendYield={s.DividendYield}
                roce={s.ROCE}
                roe={s.ROE}
                highlow={s.HighLow}
              />
            </div>
          ))}
        </div>
      ) : (
        <p className='text-center text-gray-500 text-lg mt-10'>No results found</p>
      )}
    </div>
  );
};

export default StockList;