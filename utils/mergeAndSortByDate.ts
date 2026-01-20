const mergeAndSortByDate = (pujaList, spaceList) => {
    // Merge the two arrays
    const mergedList = [...pujaList, ...spaceList];

    // Sort the merged array in descending order based on createdAt
    mergedList.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return mergedList;
};

export default mergeAndSortByDate;