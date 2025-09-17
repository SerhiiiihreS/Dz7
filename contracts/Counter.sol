// SPDX-License-Identifier: MIT
 
pragma solidity >=0.8.2 <0.9.0;

contract Counter {
    uint counter;

    function CountIncrement()
        public returns (uint)
    {
        counter++;
        return counter;
    }

    function CountDecrement()
        public returns (uint)
    {
        counter--;
        return counter;
    }

    function setCount(uint _count) public {
        counter = _count;
    }

    function getCount() public view returns (uint) {
        return counter;
    }
}

