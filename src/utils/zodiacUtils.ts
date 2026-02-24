
export interface ZodiacInfo {
  name: string;
  icon: string;
  dateRange: string;
  description: string;
}

export const getZodiacSign = (dateString: string): ZodiacInfo => {
  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.getMonth() + 1; // getMonth is 0-indexed

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
    return {
      name: 'Aries',
      icon: '♈',
      dateRange: 'Mar 21 - Apr 19',
      description: 'Bold, ambitious and a natural leader. You approach life with fearless optimism.'
    };
  } else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
    return {
      name: 'Taurus',
      icon: '♉',
      dateRange: 'Apr 20 - May 20',
      description: 'Grounded, patient and reliable. You appreciate the finer things in life and seek stability.'
    };
  } else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) {
    return {
      name: 'Gemini',
      icon: '♊',
      dateRange: 'May 21 - Jun 20',
      description: 'Intellectual, adaptable and curious. You are a social butterfly with a dual nature.'
    };
  } else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) {
    return {
      name: 'Cancer',
      icon: '♋',
      dateRange: 'Jun 21 - Jul 22',
      description: 'Intuitive, nurturing and protective. You have a deep emotional core and a strong sense of home.'
    };
  } else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
    return {
      name: 'Leo',
      icon: '♌',
      dateRange: 'Jul 23 - Aug 22',
      description: 'Confident, charismatic and loyal. You are a natural-born leader who loves to be in the spotlight.'
    };
  } else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
    return {
      name: 'Virgo',
      icon: '♍',
      dateRange: 'Aug 23 - Sep 22',
      description: 'Analytical, practical and diligent. You seek perfection and have a keen eye for detail.'
    };
  } else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) {
    return {
      name: 'Libra',
      icon: '♎',
      dateRange: 'Sep 23 - Oct 22',
      description: 'Diplomatic, charming and artistic. You seek balance and harmony in all aspects of life.'
    };
  } else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) {
    return {
      name: 'Scorpio',
      icon: '♏',
      dateRange: 'Oct 23 - Nov 21',
      description: 'Intense, passionate and mysterious. You possess great inner strength and depth of feeling.'
    };
  } else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) {
    return {
      name: 'Sagittarius',
      icon: '♐',
      dateRange: 'Nov 22 - Dec 21',
      description: 'Adventurous, optimistic and philosophical. You have an insatiable thirst for knowledge and travel.'
    };
  } else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
    return {
      name: 'Capricorn',
      icon: '♑',
      dateRange: 'Dec 22 - Jan 19',
      description: 'Disciplined, ambitious and practical. You are determined to reach the top of any mountain.'
    };
  } else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
    return {
      name: 'Aquarius',
      icon: '♒',
      dateRange: 'Jan 20 - Feb 18',
      description: 'Original, independent and humanitarian. You are a visionary who thinks outside the box.'
    };
  } else {
    return {
      name: 'Pisces',
      icon: '♓',
      dateRange: 'Feb 19 - Mar 20',
      description: 'Dreamy, compassionate and artistic. You are deeply intuitive and connected to the spiritual world.'
    };
  }
};
