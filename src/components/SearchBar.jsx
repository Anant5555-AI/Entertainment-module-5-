import React from 'react';
import { Search } from 'lucide-react';
import './SearchBar.css';

const SearchBar = ({ placeholder, onSearch }) => {
    return (
        <div className="search-bar">
            <Search className="search-icon" size={24} color="white" />
            <input
                type="text"
                placeholder={placeholder || "Search for movies or TV series"}
                className="search-input heading-m"
                onChange={(e) => onSearch && onSearch(e.target.value)}
            />
        </div>
    );
};

export default SearchBar;
