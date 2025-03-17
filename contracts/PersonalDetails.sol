// SPDX-License-Identifier: MIT
pragma solidity ^0.8.6;

contract PersonalDetails {
    struct Record {
        uint256 age;
        uint256 bloodPressure;
        uint256 sex;
        uint256 cp;
        uint256 thalach;
        uint256 oldpeak;
        uint256 caa;
        uint256 chol;
        uint256 slp;
        uint256 fbs;
        uint256 thall;
        string name;
        string phone;
        string dob;
        string email;
        string hno;
        string street;
        string city;
        string postcode;
        string state;
        string country;
    }

    mapping(address => Record) private records;
    mapping(address => bool) private hasRecord;

    function setBasicHealthData(
        uint256 _age,
        uint256 _bloodPressure,
        uint256 _sex,
        uint256 _cp,
        uint256 _thalach,
        uint256 _oldpeak,
        uint256 _caa,
        uint256 _chol,
        uint256 _slp,
        uint256 _fbs,
        uint256 _thall
    ) public {
        require(!hasRecord[msg.sender], "Record already exists");

        records[msg.sender].age = _age;
        records[msg.sender].bloodPressure = _bloodPressure;
        records[msg.sender].sex = _sex;
        records[msg.sender].cp = _cp;
        records[msg.sender].thalach = _thalach;
        records[msg.sender].oldpeak = _oldpeak;
        records[msg.sender].caa = _caa;
        records[msg.sender].chol = _chol;
        records[msg.sender].slp = _slp;
        records[msg.sender].fbs = _fbs;
        records[msg.sender].thall = _thall;

        hasRecord[msg.sender] = true;
    }

    function setPersonalData(
        string memory _name,
        string memory _phone,
        string memory _dob,
        string memory _email,
        string memory _hno,
        string memory _street,
        string memory _city,
        string memory _postcode,
        string memory _state,
        string memory _country
    ) public {
        require(hasRecord[msg.sender], "Health record must be set first");

        records[msg.sender].name = _name;
        records[msg.sender].phone = _phone;
        records[msg.sender].dob = _dob;
        records[msg.sender].email = _email;
        records[msg.sender].hno = _hno;
        records[msg.sender].street = _street;
        records[msg.sender].city = _city;
        records[msg.sender].postcode = _postcode;
        records[msg.sender].state = _state;
        records[msg.sender].country = _country;
    }

    function getRecord() public view returns (Record memory) {
        require(hasRecord[msg.sender], "No record found");
        return records[msg.sender];
    }

    function deleteRecord() public {
        require(hasRecord[msg.sender], "No record found to delete");
        delete records[msg.sender];
        hasRecord[msg.sender] = false;
    }

    function recordExists() public view returns (bool) {
        return hasRecord[msg.sender];
    }
}
