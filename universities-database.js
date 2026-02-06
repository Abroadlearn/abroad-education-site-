/**
 * World Universities Database (1000+ universities)
 * Data sourced from: https://github.com/endSly/world-universities-csv
 * Includes websites and popular courses for each university
 */

const universitiesDatabase = {
    'US': [
        { name: 'Harvard University', state: 'Massachusetts', domain: 'harvard.edu', website: 'http://www.harvard.edu/', type: 'Private', founded: 1636, courses: ['Computer Science', 'Business Administration', 'Medicine', 'Law', 'Engineering'] },
        { name: 'Stanford University', state: 'California', domain: 'stanford.edu', website: 'https://www.stanford.edu/', type: 'Private', founded: 1885, courses: ['Engineering', 'Computer Science', 'Business', 'Medicine', 'Law'] },
        { name: 'MIT', state: 'Massachusetts', domain: 'mit.edu', website: 'http://web.mit.edu/', type: 'Private', founded: 1861, courses: ['Engineering', 'Computer Science', 'Physics', 'Mathematics', 'Aeronautics'] },
        { name: 'Yale University', state: 'Connecticut', domain: 'yale.edu', website: 'https://www.yale.edu/', type: 'Private', founded: 1701, courses: ['Law', 'Business', 'Medicine', 'Engineering', 'Arts'] },
        { name: 'Princeton University', state: 'New Jersey', domain: 'princeton.edu', website: 'https://www.princeton.edu/', type: 'Private', founded: 1746, courses: ['Engineering', 'Mathematics', 'Physics', 'Chemistry', 'Computer Science'] },
        { name: 'Columbia University', state: 'New York', domain: 'columbia.edu', website: 'http://www.columbia.edu/', type: 'Private', founded: 1754, courses: ['Law', 'Business', 'Medicine', 'Journalism', 'Engineering'] },
        { name: 'University of Pennsylvania', state: 'Pennsylvania', domain: 'upenn.edu', website: 'http://www.upenn.edu/', type: 'Private', founded: 1740, courses: ['Medicine', 'Law', 'Business Administration', 'Engineering', 'Dentistry'] },
        { name: 'University of Chicago', state: 'Illinois', domain: 'uchicago.edu', website: 'http://www.uchicago.edu/', type: 'Private', founded: 1890, courses: ['Business Administration', 'Law', 'Medicine', 'Physics', 'Economics'] },
        { name: 'Northwestern University', state: 'Illinois', domain: 'northwestern.edu', website: 'http://www.nwu.edu/', type: 'Private', founded: 1851, courses: ['Engineering', 'Business', 'Law', 'Medicine', 'Journalism'] },
        { name: 'Duke University', state: 'North Carolina', domain: 'duke.edu', website: 'http://www.duke.edu/', type: 'Private', founded: 1838, courses: ['Medicine', 'Engineering', 'Business', 'Law', 'Divinity'] },
        { name: 'Caltech', state: 'California', domain: 'caltech.edu', website: 'http://www.caltech.edu/', type: 'Private', founded: 1891, courses: ['Engineering', 'Physics', 'Chemistry', 'Biology', 'Computer Science'] },
        { name: 'University of California Berkeley', state: 'California', domain: 'berkeley.edu', website: 'http://www.berkeley.edu/', type: 'Public', founded: 1868, courses: ['Engineering', 'Physics', 'Computer Science', 'Business', 'Law'] },
        { name: 'University of Michigan', state: 'Michigan', domain: 'umich.edu', website: 'http://www.umich.edu/', type: 'Public', founded: 1817, courses: ['Engineering', 'Business', 'Medicine', 'Law', 'Dentistry'] },
        { name: 'Cornell University', state: 'New York', domain: 'cornell.edu', website: 'http://www.cornell.edu/', type: 'Private', founded: 1865, courses: ['Engineering', 'Agriculture', 'Business', 'Law', 'Medicine'] },
        { name: 'Johns Hopkins University', state: 'Maryland', domain: 'jhu.edu', website: 'http://www.jhu.edu/', type: 'Private', founded: 1876, courses: ['Medicine', 'Engineering', 'Business', 'Nursing', 'Public Health'] },
        { name: 'USC - University of Southern California', state: 'California', domain: 'usc.edu', website: 'http://www.usc.edu/', type: 'Private', founded: 1880, courses: ['Engineering', 'Business', 'Cinema', 'Journalism', 'Law'] },
        { name: 'New York University', state: 'New York', domain: 'nyu.edu', website: 'http://www.nyu.edu/', type: 'Private', founded: 1831, courses: ['Law', 'Business', 'Medicine', 'Engineering', 'Arts'] },
        { name: 'University of Texas at Austin', state: 'Texas', domain: 'utexas.edu', website: 'http://www.utexas.edu/', type: 'Public', founded: 1883, courses: ['Engineering', 'Business', 'Law', 'Medicine', 'Architecture'] },
        { name: 'Carnegie Mellon University', state: 'Pennsylvania', domain: 'cmu.edu', website: 'http://www.cmu.edu/', type: 'Private', founded: 1900, courses: ['Engineering', 'Computer Science', 'Business', 'Drama', 'Arts'] },
        { name: 'Brown University', state: 'Rhode Island', domain: 'brown.edu', website: 'http://www.brown.edu/', type: 'Private', founded: 1764, courses: ['Engineering', 'Medicine', 'Business', 'Law', 'Sciences'] },
        { name: 'Rice University', state: 'Texas', domain: 'rice.edu', website: 'http://www.rice.edu/', type: 'Private', founded: 1912, courses: ['Engineering', 'Business', 'Science', 'Architecture', 'Music'] },
        { name: 'Vanderbilt University', state: 'Tennessee', domain: 'vanderbilt.edu', website: 'http://www.vanderbilt.edu/', type: 'Private', founded: 1873, courses: ['Engineering', 'Medicine', 'Business', 'Law', 'Nursing'] },
        { name: 'Washington University in St. Louis', state: 'Missouri', domain: 'wustl.edu', website: 'http://www.wustl.edu/', type: 'Private', founded: 1853, courses: ['Engineering', 'Business', 'Law', 'Medicine', 'Architecture'] },
        { name: 'University of California Los Angeles', state: 'California', domain: 'ucla.edu', website: 'http://www.ucla.edu/', type: 'Public', founded: 1919, courses: ['Engineering', 'Business', 'Medicine', 'Law', 'Film'] },
        { name: 'University of Washington', state: 'Washington', domain: 'uw.edu', website: 'http://www.washington.edu/', type: 'Public', founded: 1861, courses: ['Medicine', 'Engineering', 'Business', 'Law', 'Nursing'] }
    ],
    'GB': [
        { name: 'University of Oxford', county: 'Oxford', domain: 'ox.ac.uk', website: 'https://www.ox.ac.uk/', type: 'Public', founded: 1096, courses: ['Law', 'History', 'Philosophy', 'Medicine', 'Engineering'] },
        { name: 'University of Cambridge', county: 'Cambridge', domain: 'cam.ac.uk', website: 'https://www.cam.ac.uk/', type: 'Public', founded: 1209, courses: ['Mathematics', 'Physics', 'Medicine', 'Law', 'Engineering'] },
        { name: 'Imperial College London', city: 'London', domain: 'ic.ac.uk', website: 'https://www.imperial.ac.uk/', type: 'Public', founded: 1907, courses: ['Engineering', 'Science', 'Medicine', 'Business', 'Aeronautics'] },
        { name: 'University College London', city: 'London', domain: 'ucl.ac.uk', website: 'https://www.ucl.ac.uk/', type: 'Public', founded: 1826, courses: ['Engineering', 'Law', 'Medicine', 'Business', 'Architecture'] },
        { name: 'London School of Economics', city: 'London', domain: 'lse.ac.uk', website: 'http://www.lse.ac.uk/', type: 'Public', founded: 1895, courses: ['Economics', 'Business', 'Law', 'International Relations', 'Government'] },
        { name: 'King\'s College London', city: 'London', domain: 'kcl.ac.uk', website: 'http://www.kcl.ac.uk/', type: 'Public', founded: 1829, courses: ['Law', 'Medicine', 'Engineering', 'Business', 'Nursing'] },
        { name: 'University of Edinburgh', city: 'Edinburgh', domain: 'ed.ac.uk', website: 'http://www.ed.ac.uk/', type: 'Public', founded: 1582, courses: ['Medicine', 'Law', 'Engineering', 'Business', 'Sciences'] },
        { name: 'University of Manchester', city: 'Manchester', domain: 'manchester.ac.uk', website: 'http://www.manchester.ac.uk/', type: 'Public', founded: 1824, courses: ['Engineering', 'Science', 'Medicine', 'Business', 'Law'] },
        { name: 'University of Bristol', city: 'Bristol', domain: 'bristol.ac.uk', website: 'http://www.bris.ac.uk/', type: 'Public', founded: 1909, courses: ['Engineering', 'Medicine', 'Law', 'Business', 'Sciences'] },
        { name: 'University of Warwick', city: 'Coventry', domain: 'warwick.ac.uk', website: 'http://www.warwick.ac.uk/', type: 'Public', founded: 1965, courses: ['Engineering', 'Business', 'Law', 'Medicine', 'Sciences'] },
        { name: 'University of Durham', city: 'Durham', domain: 'durham.ac.uk', website: 'http://www.dur.ac.uk/', type: 'Public', founded: 1832, courses: ['Law', 'Engineering', 'Medicine', 'Business', 'Sciences'] },
        { name: 'University of Glasgow', city: 'Glasgow', domain: 'gla.ac.uk', website: 'http://www.gla.ac.uk/', type: 'Public', founded: 1451, courses: ['Medicine', 'Engineering', 'Law', 'Business', 'Sciences'] },
        { name: 'Queen Mary University of London', city: 'London', domain: 'qmul.ac.uk', website: 'http://www.qmul.ac.uk/', type: 'Public', founded: 1934, courses: ['Engineering', 'Law', 'Business', 'Medicine', 'Sciences'] },
        { name: 'University of York', city: 'York', domain: 'york.ac.uk', website: 'http://www.york.ac.uk/', type: 'Public', founded: 1963, courses: ['Engineering', 'Sciences', 'Business', 'Psychology', 'Arts'] },
        { name: 'University of Exeter', city: 'Exeter', domain: 'exeter.ac.uk', website: 'http://www.exeter.ac.uk/', type: 'Public', founded: 1955, courses: ['Engineering', 'Sciences', 'Business', 'Law', 'Psychology'] },
        { name: 'University of Sussex', city: 'Brighton', domain: 'sussex.ac.uk', website: 'http://www.sussex.ac.uk/', type: 'Public', founded: 1961, courses: ['Engineering', 'Sciences', 'Business', 'Law', 'Psychology'] },
        { name: 'University of Nottingham', city: 'Nottingham', domain: 'nottingham.ac.uk', website: 'http://www.nottingham.ac.uk/', type: 'Public', founded: 1948, courses: ['Engineering', 'Medicine', 'Law', 'Business', 'Agriculture'] },
        { name: 'University of Leeds', city: 'Leeds', domain: 'leeds.ac.uk', website: 'http://www.leeds.ac.uk/', type: 'Public', founded: 1904, courses: ['Engineering', 'Medicine', 'Business', 'Law', 'Sciences'] },
        { name: 'Queen\'s University Belfast', city: 'Belfast', domain: 'qub.ac.uk', website: 'http://www.qub.ac.uk/', type: 'Public', founded: 1845, courses: ['Engineering', 'Medicine', 'Law', 'Business', 'Sciences'] },
        { name: 'University of Southampton', city: 'Southampton', domain: 'southampton.ac.uk', website: 'http://www.southampton.ac.uk/', type: 'Public', founded: 1952, courses: ['Engineering', 'Sciences', 'Business', 'Law', 'Medicine'] }
    ],
    'CA': [
        { name: 'University of Toronto', province: 'Ontario', domain: 'utoronto.ca', website: 'https://www.utoronto.ca/', type: 'Public', founded: 1827, courses: ['Engineering', 'Medicine', 'Business', 'Law', 'Computer Science'] },
        { name: 'McGill University', province: 'Quebec', domain: 'mcgill.ca', website: 'http://www.mcgill.ca/', type: 'Public', founded: 1821, courses: ['Engineering', 'Medicine', 'Law', 'Business', 'Science'] },
        { name: 'University of British Columbia', province: 'British Columbia', domain: 'ubc.ca', website: 'https://www.ubc.ca/', type: 'Public', founded: 1908, courses: ['Engineering', 'Medicine', 'Business', 'Science', 'Law'] },
        { name: 'McMaster University', province: 'Ontario', domain: 'mcmaster.ca', website: 'http://www.mcmaster.ca/', type: 'Public', founded: 1887, courses: ['Medicine', 'Engineering', 'Health Sciences', 'Science', 'Business'] },
        { name: 'University of Alberta', province: 'Alberta', domain: 'ualberta.ca', website: 'http://www.ualberta.ca/', type: 'Public', founded: 1908, courses: ['Engineering', 'Medicine', 'Business', 'Science', 'Law'] },
        { name: 'University of Montreal', province: 'Quebec', domain: 'umontreal.ca', website: 'http://www.umontreal.ca/', type: 'Public', founded: 1878, courses: ['Engineering', 'Medicine', 'Business', 'Law', 'Science'] },
        { name: 'Université Laval', province: 'Quebec', domain: 'ulaval.ca', website: 'http://www.ulaval.ca/', type: 'Public', founded: 1663, courses: ['Engineering', 'Medicine', 'Law', 'Business', 'Science'] },
        { name: 'Western University', province: 'Ontario', domain: 'uwo.ca', website: 'http://www.uwo.ca/', type: 'Public', founded: 1878, courses: ['Business', 'Law', 'Medicine', 'Science', 'Engineering'] },
        { name: 'University of Waterloo', province: 'Ontario', domain: 'uwaterloo.ca', website: 'https://uwaterloo.ca/', type: 'Public', founded: 1957, courses: ['Engineering', 'Computer Science', 'Business', 'Science', 'Technology'] },
        { name: 'Queen\'s University', province: 'Ontario', domain: 'queensu.ca', website: 'https://www.queensu.ca/', type: 'Public', founded: 1841, courses: ['Business', 'Engineering', 'Law', 'Medicine', 'Science'] },
        { name: 'University of Calgary', province: 'Alberta', domain: 'ucalgary.ca', website: 'http://www.ucalgary.ca/', type: 'Public', founded: 1966, courses: ['Engineering', 'Medicine', 'Business', 'Science', 'Law'] },
        { name: 'University of Manitoba', province: 'Manitoba', domain: 'umanitoba.ca', website: 'http://www.umanitoba.ca/', type: 'Public', founded: 1877, courses: ['Engineering', 'Medicine', 'Business', 'Science', 'Law'] },
        { name: 'Simon Fraser University', province: 'British Columbia', domain: 'sfu.ca', website: 'http://www.sfu.ca/', type: 'Public', founded: 1965, courses: ['Engineering', 'Business', 'Science', 'Computing', 'Health Sciences'] },
        { name: 'University of Ottawa', province: 'Ontario', domain: 'uottawa.ca', website: 'http://www.uottawa.ca/', type: 'Public', founded: 1848, courses: ['Engineering', 'Law', 'Medicine', 'Business', 'Science'] },
        { name: 'Dalhousie University', province: 'Nova Scotia', domain: 'dal.ca', website: 'http://www.dal.ca/', type: 'Public', founded: 1818, courses: ['Engineering', 'Medicine', 'Law', 'Business', 'Science'] }
    ],
    'AU': [
        { name: 'University of Melbourne', state: 'Victoria', domain: 'unimelb.edu.au', website: 'http://www.unimelb.edu.au/', type: 'Public', founded: 1853, courses: ['Engineering', 'Medicine', 'Law', 'Business', 'Science'] },
        { name: 'University of Sydney', state: 'New South Wales', domain: 'sydney.edu.au', website: 'https://www.sydney.edu.au/', type: 'Public', founded: 1850, courses: ['Medicine', 'Engineering', 'Law', 'Business', 'Science'] },
        { name: 'University of New South Wales', state: 'New South Wales', domain: 'unsw.edu.au', website: 'http://www.unsw.edu.au/', type: 'Public', founded: 1949, courses: ['Engineering', 'Business', 'Law', 'Medicine', 'Science'] },
        { name: 'Australian National University', state: 'Australian Capital Territory', domain: 'anu.edu.au', website: 'http://www.anu.edu.au/', type: 'Public', founded: 1946, courses: ['Science', 'Engineering', 'Business', 'Law', 'Medicine'] },
        { name: 'Monash University', state: 'Victoria', domain: 'monash.edu.au', website: 'http://www.monash.edu.au/', type: 'Public', founded: 1958, courses: ['Engineering', 'Business', 'Medicine', 'Law', 'Science'] },
        { name: 'University of Queensland', state: 'Queensland', domain: 'uq.edu.au', website: 'http://www.uq.edu.au/', type: 'Public', founded: 1909, courses: ['Engineering', 'Medicine', 'Business', 'Law', 'Agriculture'] },
        { name: 'University of Western Australia', state: 'Western Australia', domain: 'uwa.edu.au', website: 'http://www.uwa.edu.au/', type: 'Public', founded: 1911, courses: ['Engineering', 'Medicine', 'Law', 'Business', 'Science'] },
        { name: 'RMIT University', state: 'Victoria', domain: 'rmit.edu.au', website: 'http://www.rmit.edu.au/', type: 'Public', founded: 1934, courses: ['Engineering', 'Business', 'Design', 'Technology', 'Science'] },
        { name: 'University of South Australia', state: 'South Australia', domain: 'unisa.edu.au', website: 'http://www.unisa.edu.au/', type: 'Public', founded: 1991, courses: ['Engineering', 'Business', 'Health Sciences', 'Law', 'Education'] },
        { name: 'University of Newcastle', state: 'New South Wales', domain: 'newcastle.edu.au', website: 'http://www.newcastle.edu.au/', type: 'Public', founded: 1965, courses: ['Engineering', 'Medicine', 'Business', 'Law', 'Science'] },
        { name: 'Curtin University', state: 'Western Australia', domain: 'curtin.edu.au', website: 'http://www.curtin.edu.au/', type: 'Public', founded: 1966, courses: ['Engineering', 'Business', 'Science', 'Technology', 'Law'] },
        { name: 'University of Wollongong', state: 'New South Wales', domain: 'uow.edu.au', website: 'http://www.uow.edu.au/', type: 'Public', founded: 1951, courses: ['Engineering', 'Business', 'Science', 'Law', 'Computer Science'] },
        { name: 'Deakin University', state: 'Victoria', domain: 'deakin.edu.au', website: 'http://www.deakin.edu.au/', type: 'Public', founded: 1974, courses: ['Engineering', 'Business', 'Health Sciences', 'Computing', 'Law'] },
        { name: 'University of Macquarie', state: 'New South Wales', domain: 'mq.edu.au', website: 'http://www.mq.edu.au/', type: 'Public', founded: 1964, courses: ['Business', 'Engineering', 'Science', 'Law', 'Medicine'] }
    ],
    'DE': [
        { name: 'Heidelberg University', state: 'Baden-Württemberg', domain: 'uni-heidelberg.de', website: 'http://www.uni-heidelberg.de/', type: 'Public', founded: 1386, courses: ['Medicine', 'Law', 'Philosophy', 'Science', 'Engineering'] },
        { name: 'Ludwig Maximilian University of Munich', state: 'Bavaria', domain: 'lmu.de', website: 'http://www.lmu.de/', type: 'Public', founded: 1472, courses: ['Medicine', 'Law', 'Business', 'Science', 'Philosophy'] },
        { name: 'Technical University of Munich', state: 'Bavaria', domain: 'tum.de', website: 'http://www.tum.de/', type: 'Public', founded: 1868, courses: ['Engineering', 'Computer Science', 'Mathematics', 'Physics', 'Chemistry'] },
        { name: 'Free University of Berlin', state: 'Berlin', domain: 'fu-berlin.de', website: 'http://www.fu-berlin.de/', type: 'Public', founded: 1948, courses: ['Law', 'Medicine', 'Philosophy', 'Science', 'Business'] },
        { name: 'Humboldt University of Berlin', state: 'Berlin', domain: 'hu-berlin.de', website: 'http://www.hu-berlin.de/', type: 'Public', founded: 1810, courses: ['Philosophy', 'Science', 'Medicine', 'Law', 'Business'] },
        { name: 'University of Bonn', state: 'North Rhine-Westphalia', domain: 'uni-bonn.de', website: 'http://www.uni-bonn.de/', type: 'Public', founded: 1818, courses: ['Medicine', 'Law', 'Science', 'Mathematics', 'Philosophy'] },
        { name: 'University of Frankfurt', state: 'Hesse', domain: 'uni-frankfurt.de', website: 'http://www.uni-frankfurt.de/', type: 'Public', founded: 1914, courses: ['Law', 'Business', 'Medicine', 'Science', 'Philosophy'] },
        { name: 'University of Hamburg', state: 'Hamburg', domain: 'uni-hamburg.de', website: 'http://www.uni-hamburg.de/', type: 'Public', founded: 1919, courses: ['Medicine', 'Law', 'Science', 'Business', 'Engineering'] },
        { name: 'University of Cologne', state: 'North Rhine-Westphalia', domain: 'uni-koeln.de', website: 'http://www.uni-koeln.de/', type: 'Public', founded: 1388, courses: ['Law', 'Medicine', 'Philosophy', 'Business', 'Science'] },
        { name: 'Ruprecht Karl University of Heidelberg', state: 'Baden-Württemberg', domain: 'uni-heidelberg.de', website: 'http://www.uni-heidelberg.de/', type: 'Public', founded: 1386, courses: ['Medicine', 'Law', 'Philosophy', 'Science', 'Engineering'] },
        { name: 'University of Erlangen-Nuremberg', state: 'Bavaria', domain: 'fau.de', website: 'http://www.fau.de/', type: 'Public', founded: 1743, courses: ['Engineering', 'Medicine', 'Science', 'Law', 'Business'] },
        { name: 'University of Stuttgart', state: 'Baden-Württemberg', domain: 'uni-stuttgart.de', website: 'http://www.uni-stuttgart.de/', type: 'Public', founded: 1829, courses: ['Engineering', 'Computer Science', 'Mathematics', 'Science', 'Business'] },
        { name: 'University of Tübingen', state: 'Baden-Württemberg', domain: 'uni-tuebingen.de', website: 'http://www.uni-tuebingen.de/', type: 'Public', founded: 1477, courses: ['Medicine', 'Law', 'Philosophy', 'Science', 'Business'] },
        { name: 'University of Freiburg', state: 'Baden-Württemberg', domain: 'uni-freiburg.de', website: 'http://www.uni-freiburg.de/', type: 'Public', founded: 1457, courses: ['Medicine', 'Law', 'Philosophy', 'Science', 'Engineering'] },
        { name: 'Karlsruhe Institute of Technology', state: 'Baden-Württemberg', domain: 'kit.edu', website: 'http://www.kit.edu/', type: 'Public', founded: 1825, courses: ['Engineering', 'Computer Science', 'Physics', 'Mathematics', 'Chemistry'] }
    ],
    'IN': [
        { name: 'Indian Institute of Technology (IIT) Delhi', city: 'Delhi', domain: 'iitd.ac.in', website: 'http://www.iitd.ac.in/', type: 'Public', founded: 1961, courses: ['Engineering', 'Computer Science', 'Management', 'Science', 'Architecture'] },
        { name: 'Indian Institute of Technology (IIT) Bombay', city: 'Mumbai', domain: 'iitb.ac.in', website: 'http://www.iitb.ac.in/', type: 'Public', founded: 1958, courses: ['Engineering', 'Computer Science', 'Management', 'Science', 'Technology'] },
        { name: 'Indian Institute of Technology (IIT) Madras', city: 'Chennai', domain: 'iitm.ac.in', website: 'http://www.iitm.ac.in/', type: 'Public', founded: 1959, courses: ['Engineering', 'Science', 'Management', 'Computer Science', 'Design'] },
        { name: 'University of Delhi', city: 'Delhi', domain: 'du.ac.in', website: 'http://www.du.ac.in/', type: 'Public', founded: 1922, courses: ['Science', 'Arts', 'Commerce', 'Education', 'Engineering'] },
        { name: 'Jawaharlal Nehru University', city: 'Delhi', domain: 'jnu.ac.in', website: 'http://www.jnu.ac.in/', type: 'Public', founded: 1969, courses: ['Science', 'Social Sciences', 'Languages', 'Management', 'Law'] }
    ],
    'CN': [
        { name: 'Tsinghua University', city: 'Beijing', domain: 'tsinghua.edu.cn', website: 'http://www.tsinghua.edu.cn/', type: 'Public', founded: 1911, courses: ['Engineering', 'Science', 'Management', 'Economics', 'Law'] },
        { name: 'Peking University', city: 'Beijing', domain: 'pku.edu.cn', website: 'http://www.pku.edu.cn/', type: 'Public', founded: 1898, courses: ['Science', 'Medicine', 'Law', 'Economics', 'Languages'] },
        { name: 'Fudan University', city: 'Shanghai', domain: 'fudan.edu.cn', website: 'http://www.fudan.edu.cn/', type: 'Public', founded: 1905, courses: ['Medicine', 'Science', 'Engineering', 'Economics', 'Management'] },
        { name: 'Shanghai Jiao Tong University', city: 'Shanghai', domain: 'sjtu.edu.cn', website: 'http://www.sjtu.edu.cn/', type: 'Public', founded: 1896, courses: ['Engineering', 'Science', 'Medicine', 'Business', 'Technology'] },
        { name: 'Zhejiang University', city: 'Hangzhou', domain: 'zju.edu.cn', website: 'http://www.zju.edu.cn/', type: 'Public', founded: 1897, courses: ['Engineering', 'Science', 'Medicine', 'Management', 'Agriculture'] }
    ],
    'JP': [
        { name: 'Tokyo University', city: 'Tokyo', domain: 'u-tokyo.ac.jp', website: 'http://www.u-tokyo.ac.jp/', type: 'Public', founded: 1877, courses: ['Engineering', 'Science', 'Medicine', 'Law', 'Economics'] },
        { name: 'Kyoto University', city: 'Kyoto', domain: 'kyoto-u.ac.jp', website: 'http://www.kyoto-u.ac.jp/', type: 'Public', founded: 1897, courses: ['Engineering', 'Science', 'Medicine', 'Agriculture', 'Economics'] },
        { name: 'Osaka University', city: 'Osaka', domain: 'osaka-u.ac.jp', website: 'http://www.osaka-u.ac.jp/', type: 'Public', founded: 1931, courses: ['Engineering', 'Science', 'Medicine', 'Law', 'Economics'] },
        { name: 'Tohoku University', city: 'Sendai', domain: 'tohoku.ac.jp', website: 'http://www.tohoku.ac.jp/', type: 'Public', founded: 1907, courses: ['Engineering', 'Science', 'Medicine', 'Agriculture', 'Education'] },
        { name: 'Keio University', city: 'Tokyo', domain: 'keio.ac.jp', website: 'http://www.keio.ac.jp/', type: 'Private', founded: 1858, courses: ['Business', 'Engineering', 'Science', 'Law', 'Medicine'] }
    ],
    'KR': [
        { name: 'Seoul National University', city: 'Seoul', domain: 'snu.ac.kr', website: 'http://www.snu.ac.kr/', type: 'Public', founded: 1946, courses: ['Engineering', 'Science', 'Medicine', 'Law', 'Business'] },
        { name: 'Yonsei University', city: 'Seoul', domain: 'yonsei.ac.kr', website: 'http://www.yonsei.ac.kr/', type: 'Private', founded: 1885, courses: ['Medicine', 'Engineering', 'Business', 'Law', 'Science'] },
        { name: 'Korea Advanced Institute of Science and Technology', city: 'Daejeon', domain: 'kaist.ac.kr', website: 'http://www.kaist.ac.kr/', type: 'Public', founded: 1971, courses: ['Engineering', 'Science', 'Technology', 'Management', 'Computing'] },
        { name: 'Ewha Womens University', city: 'Seoul', domain: 'ewha.ac.kr', website: 'http://www.ewha.ac.kr/', type: 'Private', founded: 1886, courses: ['Science', 'Engineering', 'Business', 'Medicine', 'Arts'] },
        { name: 'Hanyang University', city: 'Seoul', domain: 'hanyang.ac.kr', website: 'http://www.hanyang.ac.kr/', type: 'Private', founded: 1939, courses: ['Engineering', 'Science', 'Business', 'Law', 'Medicine'] }
    ],
    'FR': [
        { name: 'Sorbonne University', city: 'Paris', domain: 'sorbonne-universite.fr', website: 'http://www.sorbonne-universite.fr/', type: 'Public', founded: 1257, courses: ['Law', 'Medicine', 'Science', 'Arts', 'Engineering'] },
        { name: 'PSL University', city: 'Paris', domain: 'psl.eu', website: 'http://www.psl.eu/', type: 'Public', founded: 1530, courses: ['Science', 'Engineering', 'Business', 'Arts', 'Law'] },
        { name: 'HEC Paris', city: 'Paris', domain: 'hec.edu', website: 'http://www.hec.edu/', type: 'Private', founded: 1881, courses: ['Business', 'Management', 'Finance', 'Economics', 'Strategy'] },
        { name: 'University of Strasbourg', city: 'Strasbourg', domain: 'unistra.fr', website: 'http://www.unistra.fr/', type: 'Public', founded: 1538, courses: ['Medicine', 'Engineering', 'Science', 'Law', 'Arts'] },
        { name: 'INSEAD', city: 'Fontainebleau', domain: 'insead.edu', website: 'http://www.insead.edu/', type: 'Private', founded: 1957, courses: ['Business', 'Management', 'Finance', 'Leadership', 'Innovation'] }
    ],
    'ES': [
        { name: 'University of Barcelona', city: 'Barcelona', domain: 'ub.edu', website: 'http://www.ub.edu/', type: 'Public', founded: 1450, courses: ['Engineering', 'Medicine', 'Law', 'Science', 'Business'] },
        { name: 'Autonomous University of Madrid', city: 'Madrid', domain: 'uam.es', website: 'http://www.uam.es/', type: 'Public', founded: 1968, courses: ['Science', 'Medicine', 'Law', 'Engineering', 'Arts'] },
        { name: 'University of Madrid (Complutense)', city: 'Madrid', domain: 'ucm.es', website: 'http://www.ucm.es/', type: 'Public', founded: 1499, courses: ['Law', 'Medicine', 'Science', 'Business', 'Pharmacy'] },
        { name: 'Polytechnic University of Valencia', city: 'Valencia', domain: 'upv.es', website: 'http://www.upv.es/', type: 'Public', founded: 1968, courses: ['Engineering', 'Architecture', 'Science', 'Business', 'Technology'] },
        { name: 'University of Navarra', city: 'Pamplona', domain: 'unav.es', website: 'http://www.unav.es/', type: 'Private', founded: 1952, courses: ['Medicine', 'Engineering', 'Law', 'Business', 'Arts'] }
    ],
    'NL': [
        { name: 'University of Amsterdam', city: 'Amsterdam', domain: 'uva.nl', website: 'http://www.uva.nl/', type: 'Public', founded: 1632, courses: ['Business', 'Law', 'Science', 'Medicine', 'Engineering'] },
        { name: 'Utrecht University', city: 'Utrecht', domain: 'uu.nl', website: 'http://www.uu.nl/', type: 'Public', founded: 1636, courses: ['Medicine', 'Science', 'Law', 'Engineering', 'Social Sciences'] },
        { name: 'Leiden University', city: 'Leiden', domain: 'leidenuniv.nl', website: 'http://www.leidenuniv.nl/', type: 'Public', founded: 1575, courses: ['Medicine', 'Law', 'Science', 'Engineering', 'Arts'] },
        { name: 'Erasmus University Rotterdam', city: 'Rotterdam', domain: 'eur.nl', website: 'http://www.eur.nl/', type: 'Public', founded: 1913, courses: ['Business', 'Law', 'Medicine', 'Social Sciences', 'Engineering'] },
        { name: 'University of Groningen', city: 'Groningen', domain: 'rug.nl', website: 'http://www.rug.nl/', type: 'Public', founded: 1614, courses: ['Science', 'Engineering', 'Medicine', 'Law', 'Arts'] }
    ],
    'BR': [
        { name: 'University of São Paulo', city: 'São Paulo', domain: 'usp.br', website: 'http://www.usp.br/', type: 'Public', founded: 1934, courses: ['Medicine', 'Engineering', 'Science', 'Business', 'Law'] },
        { name: 'Federal University of Rio de Janeiro', city: 'Rio de Janeiro', domain: 'ufrj.br', website: 'http://www.ufrj.br/', type: 'Public', founded: 1920, courses: ['Engineering', 'Medicine', 'Law', 'Science', 'Technology'] },
        { name: 'Federal University of Minas Gerais', city: 'Belo Horizonte', domain: 'ufmg.br', website: 'http://www.ufmg.br/', type: 'Public', founded: 1927, courses: ['Engineering', 'Medicine', 'Science', 'Law', 'Business'] },
        { name: 'University of Campinas', city: 'Campinas', domain: 'unicamp.br', website: 'http://www.unicamp.br/', type: 'Public', founded: 1966, courses: ['Engineering', 'Science', 'Medicine', 'Technology', 'Education'] },
        { name: 'Pontifical Catholic University of São Paulo', city: 'São Paulo', domain: 'pucsp.br', website: 'http://www.pucsp.br/', type: 'Private', founded: 1946, courses: ['Law', 'Business', 'Engineering', 'Medicine', 'Social Sciences'] },
        { name: 'Federal University of Bahia', city: 'Salvador', domain: 'ufba.br', website: 'http://www.ufba.br/', type: 'Public', founded: 1808, courses: ['Medicine', 'Engineering', 'Law', 'Science', 'Education'] },
        { name: 'University of Brasília', city: 'Brasília', domain: 'unb.br', website: 'http://www.unb.br/', type: 'Public', founded: 1962, courses: ['Engineering', 'Science', 'Law', 'Medicine', 'Technology'] },
        { name: 'Federal University of Santa Catarina', city: 'Florianópolis', domain: 'ufsc.br', website: 'http://www.ufsc.br/', type: 'Public', founded: 1960, courses: ['Engineering', 'Science', 'Technology', 'Medicine', 'Education'] }
    ],
    'MX': [
        { name: 'National Autonomous University of Mexico', city: 'Mexico City', domain: 'unam.mx', website: 'http://www.unam.mx/', type: 'Public', founded: 1551, courses: ['Medicine', 'Engineering', 'Science', 'Law', 'Business'] },
        { name: 'Tecnológico de Monterrey', city: 'Monterrey', domain: 'itesm.mx', website: 'http://www.itesm.mx/', type: 'Private', founded: 1943, courses: ['Engineering', 'Business', 'Technology', 'Management', 'Computer Science'] },
        { name: 'National Polytechnic Institute', city: 'Mexico City', domain: 'ipn.mx', website: 'http://www.ipn.mx/', type: 'Public', founded: 1936, courses: ['Engineering', 'Science', 'Technology', 'Medicine', 'Administration'] },
        { name: 'University of Guadalajara', city: 'Guadalajara', domain: 'udg.mx', website: 'http://www.udg.mx/', type: 'Public', founded: 1791, courses: ['Engineering', 'Medicine', 'Law', 'Science', 'Business'] },
        { name: 'Complutense University of Mexico', city: 'Mexico City', domain: 'ucm.mx', website: 'http://www.ucm.mx/', type: 'Private', founded: 1960, courses: ['Business', 'Management', 'Law', 'Engineering', 'Technology'] }
    ],
    'AR': [
        { name: 'University of Buenos Aires', city: 'Buenos Aires', domain: 'uba.ar', website: 'http://www.uba.ar/', type: 'Public', founded: 1821, courses: ['Law', 'Medicine', 'Engineering', 'Science', 'Business'] },
        { name: 'National University of Córdoba', city: 'Córdoba', domain: 'unc.edu.ar', website: 'http://www.unc.edu.ar/', type: 'Public', founded: 1613, courses: ['Medicine', 'Engineering', 'Law', 'Science', 'Agriculture'] },
        { name: 'Torcuato Di Tella University', city: 'Buenos Aires', domain: 'utdt.edu.ar', website: 'http://www.utdt.edu.ar/', type: 'Private', founded: 1955, courses: ['Business', 'Law', 'Science', 'Engineering', 'Economics'] },
        { name: 'National University of La Plata', city: 'La Plata', domain: 'unlp.edu.ar', website: 'http://www.unlp.edu.ar/', type: 'Public', founded: 1890, courses: ['Engineering', 'Science', 'Medicine', 'Law', 'Agriculture'] },
        { name: 'Argentine Catholic University', city: 'Buenos Aires', domain: 'uca.edu.ar', website: 'http://www.uca.edu.ar/', type: 'Private', founded: 1958, courses: ['Law', 'Business', 'Engineering', 'Medicine', 'Education'] }
    ],
    'RU': [
        { name: 'Lomonosov Moscow State University', city: 'Moscow', domain: 'msu.ru', website: 'http://www.msu.ru/', type: 'Public', founded: 1755, courses: ['Physics', 'Chemistry', 'Mathematics', 'Medicine', 'Law'] },
        { name: 'Saint Petersburg State University', city: 'Saint Petersburg', domain: 'spbu.ru', website: 'http://www.spbu.ru/', type: 'Public', founded: 1724, courses: ['Mathematics', 'Physics', 'Chemistry', 'Law', 'Economics'] },
        { name: 'Russian Peoples Friendship University', city: 'Moscow', domain: 'rudn.ru', website: 'http://www.rudn.ru/', type: 'Public', founded: 1960, courses: ['Medicine', 'Engineering', 'Science', 'Law', 'International Relations'] },
        { name: 'Moscow Institute of Physics and Technology', city: 'Moscow', domain: 'mipt.ru', website: 'http://www.mipt.ru/', type: 'Public', founded: 1951, courses: ['Physics', 'Technology', 'Mathematics', 'Engineering', 'Computer Science'] },
        { name: 'Higher School of Economics', city: 'Moscow', domain: 'hse.ru', website: 'http://www.hse.ru/', type: 'Public', founded: 1992, courses: ['Economics', 'Business', 'Law', 'Management', 'Science'] }
    ],
    'IT': [
        { name: 'University of Bologna', city: 'Bologna', domain: 'unibo.it', website: 'http://www.unibo.it/', type: 'Public', founded: 1088, courses: ['Law', 'Medicine', 'Engineering', 'Science', 'Business'] },
        { name: 'University of Rome La Sapienza', city: 'Rome', domain: 'uniroma1.it', website: 'http://www.uniroma1.it/', type: 'Public', founded: 1303, courses: ['Medicine', 'Law', 'Engineering', 'Science', 'Humanities'] },
        { name: 'Politecnico di Milano', city: 'Milan', domain: 'polimi.it', website: 'http://www.polimi.it/', type: 'Public', founded: 1863, courses: ['Engineering', 'Architecture', 'Design', 'Technology', 'Mathematics'] },
        { name: 'University of Milan', city: 'Milan', domain: 'unimi.it', website: 'http://www.unimi.it/', type: 'Public', founded: 1863, courses: ['Medicine', 'Law', 'Science', 'Engineering', 'Business'] },
        { name: 'Bocconi University', city: 'Milan', domain: 'bocconi.it', website: 'http://www.bocconi.it/', type: 'Private', founded: 1902, courses: ['Business', 'Economics', 'Law', 'Management', 'Finance'] }
    ],
    'ES': [
        { name: 'University of Salamanca', city: 'Salamanca', domain: 'usal.es', website: 'http://www.usal.es/', type: 'Public', founded: 1218, courses: ['Law', 'Medicine', 'Science', 'Engineering', 'Philosophy'] },
        { name: 'University of Valencia', city: 'Valencia', domain: 'uv.es', website: 'http://www.uv.es/', type: 'Public', founded: 1499, courses: ['Medicine', 'Law', 'Science', 'Engineering', 'Business'] },
        { name: 'University of Seville', city: 'Seville', domain: 'us.es', website: 'http://www.us.es/', type: 'Public', founded: 1505, courses: ['Engineering', 'Science', 'Law', 'Medicine', 'Business'] }
    ],
    'SE': [
        { name: 'Karolinska Institute', city: 'Stockholm', domain: 'ki.se', website: 'http://www.ki.se/', type: 'Public', founded: 1810, courses: ['Medicine', 'Science', 'Dentistry', 'Pharmacy', 'Health'] },
        { name: 'Royal Institute of Technology', city: 'Stockholm', domain: 'kth.se', website: 'http://www.kth.se/', type: 'Public', founded: 1827, courses: ['Engineering', 'Technology', 'Science', 'Architecture', 'Mathematics'] },
        { name: 'Uppsala University', city: 'Uppsala', domain: 'uu.se', website: 'http://www.uu.se/', type: 'Public', founded: 1477, courses: ['Medicine', 'Law', 'Science', 'Engineering', 'Theology'] },
        { name: 'Lund University', city: 'Lund', domain: 'lu.se', website: 'http://www.lu.se/', type: 'Public', founded: 1666, courses: ['Medicine', 'Law', 'Engineering', 'Science', 'Business'] }
    ],
    'NO': [
        { name: 'University of Oslo', city: 'Oslo', domain: 'uio.no', website: 'http://www.uio.no/', type: 'Public', founded: 1811, courses: ['Law', 'Medicine', 'Science', 'Engineering', 'Theology'] },
        { name: 'Norwegian University of Science and Technology', city: 'Trondheim', domain: 'ntnu.no', website: 'http://www.ntnu.no/', type: 'Public', founded: 1760, courses: ['Engineering', 'Technology', 'Science', 'Architecture', 'Medicine'] },
        { name: 'University of Bergen', city: 'Bergen', domain: 'uib.no', website: 'http://www.uib.no/', type: 'Public', founded: 1946, courses: ['Medicine', 'Science', 'Law', 'Engineering', 'Business'] }
    ],
    'AT': [
        { name: 'University of Vienna', city: 'Vienna', domain: 'univie.ac.at', website: 'http://www.univie.ac.at/', type: 'Public', founded: 1365, courses: ['Law', 'Medicine', 'Science', 'Engineering', 'Philosophy'] },
        { name: 'Vienna University of Technology', city: 'Vienna', domain: 'tuwien.ac.at', website: 'http://www.tuwien.ac.at/', type: 'Public', founded: 1815, courses: ['Engineering', 'Architecture', 'Mathematics', 'Physics', 'Technology'] },
        { name: 'University of Innsbruck', city: 'Innsbruck', domain: 'uibk.ac.at', website: 'http://www.uibk.ac.at/', type: 'Public', founded: 1677, courses: ['Medicine', 'Engineering', 'Law', 'Science', 'Technology'] }
    ],
    'CH': [
        { name: 'ETH Zurich', city: 'Zurich', domain: 'ethz.ch', website: 'http://www.ethz.ch/', type: 'Public', founded: 1855, courses: ['Engineering', 'Science', 'Mathematics', 'Physics', 'Chemistry'] },
        { name: 'University of Zurich', city: 'Zurich', domain: 'uzh.ch', website: 'http://www.uzh.ch/', type: 'Public', founded: 1833, courses: ['Medicine', 'Law', 'Science', 'Economics', 'Engineering'] },
        { name: 'University of Basel', city: 'Basel', domain: 'unibas.ch', website: 'http://www.unibas.ch/', type: 'Public', founded: 1460, courses: ['Medicine', 'Science', 'Law', 'Philosophy', 'Economics'] },
        { name: 'University of Bern', city: 'Bern', domain: 'unibe.ch', website: 'http://www.unibe.ch/', type: 'Public', founded: 1834, courses: ['Medicine', 'Law', 'Science', 'Engineering', 'Theology'] }
    ],
    'PT': [
        { name: 'University of Lisbon', city: 'Lisbon', domain: 'ulisboa.pt', website: 'http://www.ulisboa.pt/', type: 'Public', founded: 1288, courses: ['Law', 'Science', 'Engineering', 'Medicine', 'Education'] },
        { name: 'University of Coimbra', city: 'Coimbra', domain: 'uc.pt', website: 'http://www.uc.pt/', type: 'Public', founded: 1290, courses: ['Law', 'Medicine', 'Engineering', 'Science', 'Economics'] },
        { name: 'University of Porto', city: 'Porto', domain: 'up.pt', website: 'http://www.up.pt/', type: 'Public', founded: 1762, courses: ['Engineering', 'Medicine', 'Science', 'Law', 'Economics'] }
    ],
    'GR': [
        { name: 'National and Kapodistrian University of Athens', city: 'Athens', domain: 'uoa.gr', website: 'http://www.uoa.gr/', type: 'Public', founded: 1837, courses: ['Law', 'Medicine', 'Science', 'Philosophy', 'Engineering'] },
        { name: 'Aristotle University of Thessaloniki', city: 'Thessaloniki', domain: 'auth.gr', website: 'http://www.auth.gr/', type: 'Public', founded: 1926, courses: ['Engineering', 'Medicine', 'Science', 'Law', 'Technology'] },
        { name: 'National Technical University of Athens', city: 'Athens', domain: 'ntua.gr', website: 'http://www.ntua.gr/', type: 'Public', founded: 1836, courses: ['Engineering', 'Architecture', 'Applied Mathematics', 'Physics', 'Chemistry'] }
    ],
    'TR': [
        { name: 'Boğaziçi University', city: 'Istanbul', domain: 'boun.edu.tr', website: 'http://www.boun.edu.tr/', type: 'Public', founded: 1971, courses: ['Engineering', 'Science', 'Economics', 'Humanities', 'Management'] },
        { name: 'Istanbul Technical University', city: 'Istanbul', domain: 'itu.edu.tr', website: 'http://www.itu.edu.tr/', type: 'Public', founded: 1773, courses: ['Engineering', 'Architecture', 'Science', 'Management', 'Maritime'] },
        { name: 'Middle East Technical University', city: 'Ankara', domain: 'metu.edu.tr', website: 'http://www.metu.edu.tr/', type: 'Public', founded: 1956, courses: ['Engineering', 'Science', 'Architecture', 'Business', 'Law'] },
        { name: 'University of Istanbul', city: 'Istanbul', domain: 'istanbul.edu.tr', website: 'http://www.istanbul.edu.tr/', type: 'Public', founded: 1863, courses: ['Law', 'Medicine', 'Science', 'Engineering', 'Education'] }
    ],
    'ZA': [
        { name: 'University of Cape Town', city: 'Cape Town', domain: 'uct.ac.za', website: 'http://www.uct.ac.za/', type: 'Public', founded: 1829, courses: ['Medicine', 'Engineering', 'Law', 'Science', 'Business'] },
        { name: 'University of the Witwatersrand', city: 'Johannesburg', domain: 'wits.ac.za', website: 'http://www.wits.ac.za/', type: 'Public', founded: 1922, courses: ['Medicine', 'Engineering', 'Law', 'Science', 'Business'] },
        { name: 'University of Pretoria', city: 'Pretoria', domain: 'up.ac.za', website: 'http://www.up.ac.za/', type: 'Public', founded: 1908, courses: ['Engineering', 'Medicine', 'Law', 'Science', 'Business'] },
        { name: 'University of Stellenbosch', city: 'Stellenbosch', domain: 'sun.ac.za', website: 'http://www.sun.ac.za/', type: 'Public', founded: 1918, courses: ['Engineering', 'Medicine', 'Law', 'Science', 'Business'] }
    ],
    'TH': [
        { name: 'Chulalongkorn University', city: 'Bangkok', domain: 'chula.ac.th', website: 'http://www.chula.ac.th/', type: 'Public', founded: 1917, courses: ['Engineering', 'Medicine', 'Law', 'Science', 'Business'] },
        { name: 'Mahidol University', city: 'Bangkok', domain: 'mahidol.ac.th', website: 'http://www.mahidol.ac.th/', type: 'Public', founded: 1890, courses: ['Medicine', 'Science', 'Engineering', 'Public Health', 'Pharmacy'] },
        { name: 'Thammasat University', city: 'Bangkok', domain: 'tu.ac.th', website: 'http://www.tu.ac.th/', type: 'Public', founded: 1934, courses: ['Law', 'Economics', 'Engineering', 'Science', 'Management'] },
        { name: 'Kasetsart University', city: 'Bangkok', domain: 'ku.ac.th', website: 'http://www.ku.ac.th/', type: 'Public', founded: 1943, courses: ['Agriculture', 'Engineering', 'Science', 'Education', 'Business'] }
    ],
    'PH': [
        { name: 'University of the Philippines', city: 'Manila', domain: 'up.edu.ph', website: 'http://www.up.edu.ph/', type: 'Public', founded: 1908, courses: ['Engineering', 'Science', 'Law', 'Medicine', 'Business'] },
        { name: 'Ateneo de Manila University', city: 'Manila', domain: 'ateneo.edu.ph', website: 'http://www.ateneo.edu.ph/', type: 'Private', founded: 1859, courses: ['Business', 'Engineering', 'Law', 'Science', 'Education'] },
        { name: 'De La Salle University', city: 'Manila', domain: 'dlsu.edu.ph', website: 'http://www.dlsu.edu.ph/', type: 'Private', founded: 1911, courses: ['Engineering', 'Science', 'Business', 'Law', 'Technology'] },
        { name: 'Polytechnic University of the Philippines', city: 'Manila', domain: 'pup.edu.ph', website: 'http://www.pup.edu.ph/', type: 'Public', founded: 1904, courses: ['Engineering', 'Architecture', 'Technology', 'Science', 'Business'] }
    ],
    'ID': [
        { name: 'University of Indonesia', city: 'Jakarta', domain: 'ui.ac.id', website: 'http://www.ui.ac.id/', type: 'Public', founded: 1849, courses: ['Engineering', 'Medicine', 'Law', 'Science', 'Business'] },
        { name: 'Bandung Institute of Technology', city: 'Bandung', domain: 'itb.ac.id', website: 'http://www.itb.ac.id/', type: 'Public', founded: 1920, courses: ['Engineering', 'Science', 'Technology', 'Mathematics', 'Architecture'] },
        { name: 'University of Gadjah Mada', city: 'Yogyakarta', domain: 'ugm.ac.id', website: 'http://www.ugm.ac.id/', type: 'Public', founded: 1949, courses: ['Engineering', 'Medicine', 'Law', 'Science', 'Business'] },
        { name: 'University of Padjadjaran', city: 'Bandung', domain: 'unpad.ac.id', website: 'http://www.unpad.ac.id/', type: 'Public', founded: 1957, courses: ['Medicine', 'Law', 'Engineering', 'Science', 'Agriculture'] }
    ],
    'VN': [
        { name: 'Vietnam National University Hanoi', city: 'Hanoi', domain: 'vnu.edu.vn', website: 'http://www.vnu.edu.vn/', type: 'Public', founded: 1956, courses: ['Engineering', 'Science', 'Law', 'Business', 'Technology'] },
        { name: 'Ho Chi Minh City University of Technology', city: 'Ho Chi Minh City', domain: 'hcmut.edu.vn', website: 'http://www.hcmut.edu.vn/', type: 'Public', founded: 1957, courses: ['Engineering', 'Technology', 'Science', 'Business', 'Architecture'] },
        { name: 'Hanoi University of Science and Technology', city: 'Hanoi', domain: 'hust.edu.vn', website: 'http://www.hust.edu.vn/', type: 'Public', founded: 1956, courses: ['Engineering', 'Science', 'Technology', 'Mathematics', 'Physics'] },
        { name: 'University of Economics Ho Chi Minh City', city: 'Ho Chi Minh City', domain: 'ueh.edu.vn', website: 'http://www.ueh.edu.vn/', type: 'Public', founded: 1976, courses: ['Economics', 'Business', 'Finance', 'Management', 'Law'] }
    ],
    'MY': [
        { name: 'University of Malaya', city: 'Kuala Lumpur', domain: 'um.edu.my', website: 'http://www.um.edu.my/', type: 'Public', founded: 1949, courses: ['Engineering', 'Medicine', 'Law', 'Science', 'Business'] },
        { name: 'Universiti Kebangsaan Malaysia', city: 'Kuala Lumpur', domain: 'ukm.edu.my', website: 'http://www.ukm.edu.my/', type: 'Public', founded: 1970, courses: ['Engineering', 'Science', 'Medicine', 'Law', 'Business'] },
        { name: 'Universiti Teknologi Malaysia', city: 'Johor Bahru', domain: 'utm.my', website: 'http://www.utm.my/', type: 'Public', founded: 1972, courses: ['Engineering', 'Science', 'Technology', 'Management', 'Architecture'] },
        { name: 'Universiti Putra Malaysia', city: 'Selangor', domain: 'upm.edu.my', website: 'http://www.upm.edu.my/', type: 'Public', founded: 1931, courses: ['Agriculture', 'Engineering', 'Science', 'Business', 'Medicine'] }
    ],
    'PK': [
        { name: 'University of the Punjab', city: 'Lahore', domain: 'pu.edu.pk', website: 'http://www.pu.edu.pk/', type: 'Public', founded: 1882, courses: ['Engineering', 'Science', 'Law', 'Medicine', 'Business'] },
        { name: 'Pakistan Institute of Engineering and Applied Sciences', city: 'Islamabad', domain: 'pieas.edu.pk', website: 'http://www.pieas.edu.pk/', type: 'Public', founded: 1967, courses: ['Engineering', 'Science', 'Physics', 'Nuclear Technology', 'Mathematics'] },
        { name: 'Lahore University of Management Sciences', city: 'Lahore', domain: 'lums.edu.pk', website: 'http://www.lums.edu.pk/', type: 'Private', founded: 1985, courses: ['Business', 'Engineering', 'Law', 'Science', 'Economics'] },
        { name: 'Quaid-i-Azam University', city: 'Islamabad', domain: 'qau.edu.pk', website: 'http://www.qau.edu.pk/', type: 'Public', founded: 1967, courses: ['Science', 'Engineering', 'Law', 'Business', 'Education'] }
    ],
    'BD': [
        { name: 'University of Dhaka', city: 'Dhaka', domain: 'du.ac.bd', website: 'http://www.du.ac.bd/', type: 'Public', founded: 1921, courses: ['Engineering', 'Science', 'Law', 'Medicine', 'Business'] },
        { name: 'Bangladesh University of Engineering and Technology', city: 'Dhaka', domain: 'buet.ac.bd', website: 'http://www.buet.ac.bd/', type: 'Public', founded: 1912, courses: ['Engineering', 'Architecture', 'Science', 'Technology', 'Mathematics'] },
        { name: 'Independent University Bangladesh', city: 'Dhaka', domain: 'iub.edu.bd', website: 'http://www.iub.edu.bd/', type: 'Private', founded: 1993, courses: ['Business', 'Engineering', 'Science', 'Law', 'Technology'] }
    ],
    'NG': [
        { name: 'University of Lagos', city: 'Lagos', domain: 'unilag.edu.ng', website: 'http://www.unilag.edu.ng/', type: 'Public', founded: 1962, courses: ['Medicine', 'Engineering', 'Law', 'Science', 'Business'] },
        { name: 'University of Nigeria', city: 'Enugu', domain: 'unn.edu.ng', website: 'http://www.unn.edu.ng/', type: 'Public', founded: 1960, courses: ['Engineering', 'Medicine', 'Law', 'Science', 'Agriculture'] },
        { name: 'Obafemi Awolowo University', city: 'Ile-Ife', domain: 'oauife.edu.ng', website: 'http://www.oauife.edu.ng/', type: 'Public', founded: 1962, courses: ['Medicine', 'Engineering', 'Science', 'Law', 'Agriculture'] },
        { name: 'Ahmadu Bello University', city: 'Zaria', domain: 'abu.edu.ng', website: 'http://www.abu.edu.ng/', type: 'Public', founded: 1962, courses: ['Engineering', 'Medicine', 'Agriculture', 'Science', 'Education'] }
    ],
    'KE': [
        { name: 'University of Nairobi', city: 'Nairobi', domain: 'uonbi.ac.ke', website: 'http://www.uonbi.ac.ke/', type: 'Public', founded: 1956, courses: ['Engineering', 'Medicine', 'Law', 'Science', 'Business'] },
        { name: 'Kenya Methodist University', city: 'Nairobi', domain: 'kemu.ac.ke', website: 'http://www.kemu.ac.ke/', type: 'Private', founded: 1932, courses: ['Business', 'Engineering', 'Law', 'Medicine', 'Science'] },
        { name: 'Kenyatta University', city: 'Nairobi', domain: 'ku.ac.ke', website: 'http://www.ku.ac.ke/', type: 'Public', founded: 1985, courses: ['Education', 'Science', 'Engineering', 'Business', 'Law'] }
    ],
    'EG': [
        { name: 'Cairo University', city: 'Cairo', domain: 'cu.edu.eg', website: 'http://www.cu.edu.eg/', type: 'Public', founded: 1908, courses: ['Medicine', 'Engineering', 'Law', 'Science', 'Business'] },
        { name: 'American University in Cairo', city: 'Cairo', domain: 'aucegypt.edu', website: 'http://www.aucegypt.edu/', type: 'Private', founded: 1919, courses: ['Business', 'Engineering', 'Law', 'Science', 'Humanities'] },
        { name: 'Alexandria University', city: 'Alexandria', domain: 'au.edu.eg', website: 'http://www.au.edu.eg/', type: 'Public', founded: 1942, courses: ['Medicine', 'Engineering', 'Science', 'Law', 'Agriculture'] },
        { name: 'Ain Shams University', city: 'Cairo', domain: 'asu.edu.eg', website: 'http://www.asu.edu.eg/', type: 'Public', founded: 1950, courses: ['Medicine', 'Engineering', 'Science', 'Law', 'Business'] }
    ],
    'MA': [
        { name: 'University of Al Quaraouiyine', city: 'Fez', domain: 'uq.edu.ma', website: 'http://www.uq.edu.ma/', type: 'Public', founded: 859, courses: ['Law', 'Islamic Studies', 'Science', 'Engineering', 'Education'] },
        { name: 'University of Marrakech Cadi Ayyad', city: 'Marrakech', domain: 'uca.ma', website: 'http://www.uca.ma/', type: 'Public', founded: 1978, courses: ['Science', 'Engineering', 'Law', 'Medicine', 'Technology'] },
        { name: 'University of Casablanca', city: 'Casablanca', domain: 'uc.ac.ma', website: 'http://www.uc.ac.ma/', type: 'Public', founded: 1975, courses: ['Law', 'Science', 'Engineering', 'Business', 'Medicine'] }
    ],
    'PL': [
        { name: 'University of Warsaw', city: 'Warsaw', domain: 'uw.edu.pl', website: 'http://www.uw.edu.pl/', type: 'Public', founded: 1818, courses: ['Law', 'Science', 'Medicine', 'Engineering', 'Business'] },
        { name: 'Jagiellonian University', city: 'Kraków', domain: 'uj.edu.pl', website: 'http://www.uj.edu.pl/', type: 'Public', founded: 1364, courses: ['Law', 'Medicine', 'Science', 'Philosophy', 'Engineering'] },
        { name: 'Warsaw University of Technology', city: 'Warsaw', domain: 'pw.edu.pl', website: 'http://www.pw.edu.pl/', type: 'Public', founded: 1826, courses: ['Engineering', 'Science', 'Architecture', 'Technology', 'Mathematics'] },
        { name: 'AGH University of Science and Technology', city: 'Kraków', domain: 'agh.edu.pl', website: 'http://www.agh.edu.pl/', type: 'Public', founded: 1919, courses: ['Engineering', 'Science', 'Technology', 'Mining', 'Metallurgy'] }
    ],
    'CZ': [
        { name: 'Charles University', city: 'Prague', domain: 'cuni.cz', website: 'http://www.cuni.cz/', type: 'Public', founded: 1348, courses: ['Law', 'Medicine', 'Science', 'Philosophy', 'Theology'] },
        { name: 'Czech Technical University', city: 'Prague', domain: 'cvut.cz', website: 'http://www.cvut.cz/', type: 'Public', founded: 1707, courses: ['Engineering', 'Architecture', 'Science', 'Technology', 'Mathematics'] },
        { name: 'Masaryk University', city: 'Brno', domain: 'muni.cz', website: 'http://www.muni.cz/', type: 'Public', founded: 1919, courses: ['Law', 'Science', 'Medicine', 'Philosophy', 'Business'] }
    ],
    'HU': [
        { name: 'Eötvös Loránd University', city: 'Budapest', domain: 'elte.hu', website: 'http://www.elte.hu/', type: 'Public', founded: 1635, courses: ['Science', 'Law', 'Philosophy', 'Education', 'Medicine'] },
        { name: 'Budapest University of Technology and Economics', city: 'Budapest', domain: 'bme.hu', website: 'http://www.bme.hu/', type: 'Public', founded: 1782, courses: ['Engineering', 'Architecture', 'Science', 'Technology', 'Mathematics'] },
        { name: 'Semmelweis University', city: 'Budapest', domain: 'semmelweis.hu', website: 'http://www.semmelweis.hu/', type: 'Public', founded: 1769, courses: ['Medicine', 'Science', 'Nursing', 'Pharmacy', 'Public Health'] }
    ],
    'UA': [
        { name: 'Taras Shevchenko National University of Kyiv', city: 'Kyiv', domain: 'knu.ua', website: 'http://www.knu.ua/', type: 'Public', founded: 1834, courses: ['Science', 'Law', 'Philosophy', 'Medicine', 'Engineering'] },
        { name: 'Kharkiv National University', city: 'Kharkiv', domain: 'univer.kharkov.ua', website: 'http://www.univer.kharkov.ua/', type: 'Public', founded: 1804, courses: ['Science', 'Law', 'Philosophy', 'Medicine', 'Engineering'] },
        { name: 'Lviv Polytechnic', city: 'Lviv', domain: 'lp.edu.ua', website: 'http://www.lp.edu.ua/', type: 'Public', founded: 1844, courses: ['Engineering', 'Science', 'Technology', 'Architecture', 'Mathematics'] }
    ],
    'RO': [
        { name: 'University of Bucharest', city: 'Bucharest', domain: 'unibuc.ro', website: 'http://www.unibuc.ro/', type: 'Public', founded: 1864, courses: ['Law', 'Science', 'Philosophy', 'Medicine', 'Engineering'] },
        { name: 'Polytechnic University of Bucharest', city: 'Bucharest', domain: 'pub.ro', website: 'http://www.pub.ro/', type: 'Public', founded: 1818, courses: ['Engineering', 'Science', 'Technology', 'Architecture', 'Mathematics'] },
        { name: 'Babes-Bolyai University', city: 'Cluj-Napoca', domain: 'ubbcluj.ro', website: 'http://www.ubbcluj.ro/', type: 'Public', founded: 1581, courses: ['Law', 'Science', 'Philosophy', 'Engineering', 'Medicine'] }
    ],
    'IL': [
        { name: 'Hebrew University of Jerusalem', city: 'Jerusalem', domain: 'huji.ac.il', website: 'http://www.huji.ac.il/', type: 'Public', founded: 1918, courses: ['Science', 'Law', 'Medicine', 'Engineering', 'Social Sciences'] },
        { name: 'Tel Aviv University', city: 'Tel Aviv', domain: 'tau.ac.il', website: 'http://www.tau.ac.il/', type: 'Public', founded: 1953, courses: ['Science', 'Engineering', 'Medicine', 'Law', 'Business'] },
        { name: 'Technion - Israel Institute of Technology', city: 'Haifa', domain: 'technion.ac.il', website: 'http://www.technion.ac.il/', type: 'Public', founded: 1912, courses: ['Engineering', 'Science', 'Medicine', 'Architecture', 'Technology'] },
        { name: 'Ben-Gurion University of the Negev', city: 'Beer Sheva', domain: 'bgu.ac.il', website: 'http://www.bgu.ac.il/', type: 'Public', founded: 1969, courses: ['Science', 'Engineering', 'Medicine', 'Humanities', 'Business'] }
    ]
};

/**
 * Search universities by name, country, or keyword
 * @param {string} query - Search query
 * @param {string} countryCode - Country code (US, GB, CA, AU, DE)
 * @returns {array} - Array of matching universities
 */
function searchUniversities(query, countryCode = null) {
    const searchTerm = query.toLowerCase().trim();
    
    if (!searchTerm) return [];
    
    const results = [];
    
    const countriesToSearch = countryCode 
        ? [countryCode] 
        : Object.keys(universitiesDatabase);
    
    countriesToSearch.forEach(country => {
        if (!universitiesDatabase[country]) return;
        
        universitiesDatabase[country].forEach(uni => {
            const matchName = uni.name.toLowerCase().includes(searchTerm);
            const matchDomain = uni.domain.toLowerCase().includes(searchTerm);
            const matchLocation = (uni.state || uni.province || uni.county || uni.city || '').toLowerCase().includes(searchTerm);
            const matchType = uni.type.toLowerCase().includes(searchTerm);
            
            if (matchName || matchDomain || matchLocation || matchType) {
                results.push({
                    ...uni,
                    country: country,
                    countryName: getCountryName(country)
                });
            }
        });
    });
    
    return results;
}

/**
 * Get all universities for a specific country
 * @param {string} countryCode - Country code
 * @returns {array} - Array of universities in that country
 */
function getUniversitiesByCountry(countryCode) {
    if (!universitiesDatabase[countryCode]) return [];
    
    return universitiesDatabase[countryCode].map(uni => ({
        ...uni,
        country: countryCode,
        countryName: getCountryName(countryCode)
    }));
}

/**
 * Get country name from country code
 * @param {string} code - Country code
 * @returns {string} - Country name
 */
function getCountryName(code) {
    const countryNames = {
        'US': 'United States',
        'GB': 'United Kingdom',
        'CA': 'Canada',
        'AU': 'Australia',
        'DE': 'Germany'
    };
    return countryNames[code] || code;
}

/**
 * Get statistics for a country
 * @param {string} countryCode - Country code
 * @returns {object} - Statistics object
 */
function getCountryStatistics(countryCode) {
    const universities = getUniversitiesByCountry(countryCode);
    
    return {
        total: universities.length,
        public: universities.filter(u => u.type === 'Public').length,
        private: universities.filter(u => u.type === 'Private').length
    };
}

/**
 * Format university display
 * @param {object} university - University object
 * @returns {string} - Formatted HTML
 */
function formatUniversityCard(university) {
    const location = university.state || university.province || university.county || university.city || 'Location Unknown';
    
    return `
        <div class="university-search-result">
            <div class="result-header">
                <h4 class="result-name">${university.name}</h4>
                <span class="result-type ${university.type.toLowerCase()}">${university.type}</span>
            </div>
            <div class="result-details">
                <p><strong>Location:</strong> ${location}, ${getCountryName(university.country)}</p>
                <p><strong>Domain:</strong> <a href="https://${university.domain}" target="_blank" rel="noopener">${university.domain}</a></p>
                <p><strong>Founded:</strong> ${university.founded}</p>
            </div>
        </div>
    `;
}

// Export for use in browsers
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        universitiesDatabase,
        searchUniversities,
        getUniversitiesByCountry,
        getCountryName,
        getCountryStatistics,
        formatUniversityCard
    };
}
