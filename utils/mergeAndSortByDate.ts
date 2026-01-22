const mergeAndSortByDate = (pujaList: any, spaceList: any) => {
    // Merge the two arrays
    const mergedList = [...pujaList, ...spaceList];

    // Sort the merged array in descending order based on createdAt
    mergedList.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return mergedList;
};

export default mergeAndSortByDate;